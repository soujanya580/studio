import { NextResponse } from 'next/server';
import { MOCK_BLOOM_DATA, MOCK_GLOBAL_TREND, MOCK_REGIONAL_SHIFT } from '@/lib/mock-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dataSet = searchParams.get('dataset');
  const year = searchParams.get('year');

  if (dataSet === 'global_trend') {
    return NextResponse.json(MOCK_GLOBAL_TREND);
  }

  if (dataSet === 'regional_shift') {
    return NextResponse.json(MOCK_REGIONAL_SHIFT);
  }
  
  let data = MOCK_BLOOM_DATA;

  if (year) {
    const numericYear = parseInt(year, 10);
    if (!isNaN(numericYear)) {
      data = data.filter(d => d.year === numericYear);
    }
  }

  return NextResponse.json(data);
}
