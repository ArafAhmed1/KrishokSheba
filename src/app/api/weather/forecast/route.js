import { NextResponse } from 'next/server';
import { getWeatherForecast } from '@/lib/services/weather';

// Forecast coordinates and requested day count are read from the query string.
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const latitude = parseFloat(url.searchParams.get('lat'));
    const longitude = parseFloat(url.searchParams.get('lon'));
    const days = parseInt(url.searchParams.get('days') || '5');

    // Reject missing and non-numeric coordinates before calling the weather service.
    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: 'Latitude and longitude are required' },
        { status: 400 },
      );
    }

    const forecast = await getWeatherForecast(latitude, longitude, days);

    return NextResponse.json({
      success: true,
      forecast,
    });
  } catch (error) {
    console.error('Weather forecast error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weather forecast' },
      { status: 500 },
    );
  }
}
