import { NextResponse } from 'next/server';
import { generatePlan } from '@/lib/utils/planGenerator';
import { getCropById } from '@/lib/data/crops';
import { UNITS } from '@/lib/data/units';
import { authenticateRequest } from '@/lib/auth/middleware';

const REQUIRED_FIELDS = [
  'cropId',
  'landSize',
  'landUnit',
  'landCondition',
  'soilType',
  'plantingDate',
  'district',
];
const VALID_LAND_CONDITIONS = ['fertile', 'average', 'poor'];
const VALID_SOIL_TYPES = ['loamy', 'clay', 'sandy', 'silt'];

function errorResponse(error, status) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request) {
  try {
    // Any logged-in user can generate a plan; the route is not restricted to farmers.
    const authUser = await authenticateRequest(request);
    if (!authUser) {
      return errorResponse(
        'Unauthorized — please log in to generate a plan',
        401,
      );
    }

    const body = await request.json();
    const {
      cropId,
      landSize,
      landUnit,
      landCondition,
      soilType,
      plantingDate,
      district,
      upazila,
    } = body;

    // Check required fields before running the individual format/value checks.
    const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
    if (missing.length > 0) {
      return errorResponse(`Missing required fields: ${missing.join(', ')}`, 400);
    }

    if (!getCropById(cropId)) {
      return errorResponse(`Invalid crop: ${cropId}`, 400);
    }

    const validUnits = Object.values(UNITS);
    if (!validUnits.includes(landUnit)) {
      return errorResponse(
        `Invalid land unit. Must be one of: ${validUnits.join(', ')}`,
        400,
      );
    }

    const parsedSize = parseFloat(landSize);
    if (isNaN(parsedSize) || parsedSize <= 0) {
      return errorResponse('Land size must be a positive number', 400);
    }

    if (!VALID_LAND_CONDITIONS.includes(landCondition)) {
      return errorResponse(
        `Invalid land condition. Must be one of: ${VALID_LAND_CONDITIONS.join(', ')}`,
        400,
      );
    }

    if (!VALID_SOIL_TYPES.includes(soilType)) {
      return errorResponse(
        `Invalid soil type. Must be one of: ${VALID_SOIL_TYPES.join(', ')}`,
        400,
      );
    }

    const date = new Date(plantingDate);
    if (isNaN(date.getTime())) {
      return errorResponse('Invalid planting date', 400);
    }

    // Prevent plans from being created with dates more than one year in the past.
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    if (date < oneYearAgo) {
      return errorResponse(
        'Planting date cannot be more than 1 year in the past',
        400,
      );
    }

    // Generate the plan from the validated inputs; this route does not save it.
    const plan = generatePlan({
      cropId,
      landSize: parsedSize,
      landUnit,
      landCondition,
      soilType,
      plantingDate,
      district,
      upazila: upazila || '',
    });

    return NextResponse.json({
      success: true,
      plan,
    });
  } catch (error) {
    console.error('Plan generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate plan. Please try again.' },
      { status: 500 },
    );
  }
}
