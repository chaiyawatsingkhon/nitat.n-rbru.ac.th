import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

export async function GET() {
  try {
    const data = await executeQuery<{}>(
      'SELECT YEAR(release_date) AS release_year, SUM(opening) AS sum_opening FROM `topopening` GROUP BY YEAR(release_date) ORDER BY YEAR(release_date);'
    );

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph02 data' }, { status: 500 });
  }
}