import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      countryCode,
      contactNumber,
      email,
      dateOfTravel,
      numberOfPeople,
      hotelCategory,
      numberOfChildren
    } = body;

    // Server-Side Validation
    if (!fullName || !fullName.trim()) {
      return NextResponse.json({ success: false, message: 'Full name is required.' }, { status: 400 });
    }
    if (!contactNumber || !contactNumber.trim()) {
      return NextResponse.json({ success: false, message: 'Contact number is required.' }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ success: false, message: 'Valid email is required.' }, { status: 400 });
    }
    if (!dateOfTravel) {
      return NextResponse.json({ success: false, message: 'Travel date is required.' }, { status: 400 });
    }
    const travelDate = new Date(dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (travelDate <= today) {
      return NextResponse.json({ success: false, message: 'Travel date must be in the future.' }, { status: 400 });
    }
    const parsedPeople = Number(numberOfPeople);
    if (isNaN(parsedPeople) || parsedPeople < 1) {
      return NextResponse.json({ success: false, message: 'Number of people must be at least 1.' }, { status: 400 });
    }
    const allowedCategories = ['Standard', 'Deluxe', 'Luxury'];
    if (!allowedCategories.includes(hotelCategory)) {
      return NextResponse.json({ success: false, message: 'Invalid hotel category.' }, { status: 400 });
    }
    const parsedChildren = numberOfChildren !== undefined ? Number(numberOfChildren) : 0;
    if (isNaN(parsedChildren) || parsedChildren < 0) {
      return NextResponse.json({ success: false, message: 'Number of children cannot be negative.' }, { status: 400 });
    }

    // Insert into Supabase database
    const { data, error } = await supabase
      .from('enquiries')
      .insert([
        {
          full_name: fullName.trim(),
          country_code: countryCode || '+91',
          contact_number: contactNumber.trim(),
          email: email.trim(),
          date_of_travel: dateOfTravel,
          number_of_people: parsedPeople,
          hotel_category: hotelCategory,
          number_of_children: parsedChildren
        }
      ])
      .select();

    if (error) {
      console.error('Supabase error:', error.message);
      return NextResponse.json({ success: false, message: 'Database insertion failed: ' + error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: data[0]
    }, { status: 201 });

  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
  }
}