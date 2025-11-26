import Link from 'next/link';
import { Award, Zap, Upload, Download, CheckCircle } from 'lucide-react';
import Header from '../components/Header';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Certificate Generator
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Create professional certificates in minutes. Upload your template, add data, and generate hundreds of personalized certificates instantly.
        </p>
        <Link
          href="/generator"
          className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-lg text-lg font-semibold transition-colors shadow-lg"
        >
          <Award className="w-6 h-6 mr-2" />
          Start Creating Now
        </Link>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Our Generator?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg">
            <Zap className="w-12 h-12 text-yellow-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Lightning Fast</h3>
            <p className="text-gray-400">
              Generate hundreds of certificates in seconds. Perfect for events, workshops, and training programs.
            </p>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg">
            <Upload className="w-12 h-12 text-green-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Easy to Use</h3>
            <p className="text-gray-400">
              Simply upload your certificate template and Excel data file. Our intuitive interface does the rest.
            </p>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-xl shadow-lg">
            <Download className="w-12 h-12 text-blue-500 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Bulk Download</h3>
            <p className="text-gray-400">
              Download all certificates in a single ZIP file. Each certificate is automatically named and organized.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Upload Your Template</h3>
              <p className="text-gray-400">
                Upload your certificate design as a PDF or image file (PNG/JPEG).
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Add Text Fields</h3>
              <p className="text-gray-400">
                Place text boxes where you want personalized information to appear. Customize fonts, sizes, and colors.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Upload Data Sheet</h3>
              <p className="text-gray-400">
                Upload an Excel file (.xlsx) with recipient data. Column headers should match your text field names.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Generate & Download</h3>
              <p className="text-gray-400">
                Click generate and download all your personalized certificates in a ZIP file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Perfect For</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold">Educational Institutions</h3>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold">Training Programs</h3>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold">Corporate Events</h3>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
            <h3 className="font-semibold">Workshops & Seminars</h3>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of educators and organizers who trust our certificate generator.
        </p>
        <Link
          href="/generator"
          className="inline-flex items-center px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-lg text-lg font-semibold transition-colors shadow-lg"
        >
          Create Your First Certificate
        </Link>
      </section>
    </div>
  );
}