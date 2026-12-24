import { NextResponse } from 'next/server';
import { getCurrentWeather } from '@/lib/services/weather';

// Coordinates are read from the query string for the current-weather request.
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const latitude = parseFloat(url.searchParams.get('lat'));
    const longitude = parseFloat(url.searchParams.get('lon'));

    // Reject missing and non-numeric coordinates before calling the weather service.
    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: 'Latitude and longitude are required' },
        { status: 400 },
      );
    }

    const weather = await getCurrentWeather(latitude, longitude);

    return NextResponse.json({
      success: true,
      weather,
    });
  } catch (error) {
    console.error('Weather API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 },
    );
  }
}
