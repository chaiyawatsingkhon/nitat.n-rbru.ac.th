import { NextResponse } from 'next/server';
import { executeQuery } from '../../lib/db';

export async function GET() {
  try {
    const data = await executeQuery<{}>(
      'SELECT title, opening, total_gross FROM `topopening` ORDER BY total_gross DESC LIMIT 5;'
    );

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching graph03 data' }, { status: 500 });
  }
}