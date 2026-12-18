import LineChart01 from './components/line-chart-01';
import BarChart02 from './components/bar-chart-02';
import BarChart03 from './components/bar-chart-03';
import { LineChart02 } from './components/line-chart-02';

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-100 space-y-8">
      <h1 className="text-3xl font-bold text-center text-gray-800">
        Movie Data Visualization
      </h1>

      <LineChart01 />
      <BarChart02 />
      <BarChart03 />
      <LineChart02 />
    </main>
  );
}