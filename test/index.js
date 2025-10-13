import React from 'react';
import { Shield, Lock, Key, User, Cloud, Database, CheckCircle, AlertCircle, Users, Book } from 'lucide-react';

export default function ConceptualFramework() {
return (
<div className="w-full min-h-screen bg-white p-8">
<div className="max-w-6xl mx-auto">
{/* Header */}
<div className="text-center mb-8">
<h2 className="text-2xl font-bold text-gray-800 mb-2">
Kerangka Konseptual Penelitian
</h2>
</div>


    {/* Main Diagram */}
    <div className="relative bg-white rounded-lg p-8">
      
      {/* Top Row - Input Components */}
      <div className="flex justify-center items-start gap-12 mb-12">
        {/* Mahasiswa */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 bg-blue-100 rounded-2xl flex items-center justify-center mb-3 border-4 border-blue-400 shadow-lg">
            <Users className="w-16 h-16 text-blue-600" />
          </div>
          <p className="text-base font-bold text-gray-800 text-center">Mahasiswa<br/>Ilmu Komputer</p>
        </div>

        {/* Layanan Cloud */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 bg-purple-100 rounded-2xl flex items-center justify-center mb-3 border-4 border-purple-400 shadow-lg">
            <Cloud className="w-16 h-16 text-purple-600" />
          </div>
          <p className="text-base font-bold text-gray-800 text-center">Layanan<br/>Cloud Computing</p>
        </div>

        {/* Data Akademik */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 bg-green-100 rounded-2xl flex items-center justify-center mb-3 border-4 border-green-400 shadow-lg">
            <Database className="w-16 h-16 text-green-600" />
          </div>
          <p className="text-base font-bold text-gray-800 text-center">Data<br/>Akademik</p>
        </div>
      </div>

      {/* Arrows pointing down */}
      <div className="flex justify-center gap-32 mb-8">
        <div className="flex flex-col items-center">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-blue-500"></div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-purple-500"></div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-green-500"></div>
        </div>
      </div>

      {/* Middle Row - Three Factors */}
      <div className="flex justify-center items-start gap-8 mb-12">
        {/* Kesadaran Keamanan */}
        <div className="flex flex-col items-center flex-1 max-w-xs">
          <div className="w-full min-h-[180px] bg-yellow-50 rounded-2xl flex flex-col items-center justify-center p-4 border-4 border-yellow-400 shadow-lg">
            <AlertCircle className="w-12 h-12 text-yellow-600 mb-3" />
            <p className="text-base font-bold text-gray-800 text-center mb-3">Kesadaran<br/>Keamanan</p>
            <div className="text-xs text-gray-700 text-left w-full px-2">
              <p>• Literasi Digital</p>
              <p>• Pengalaman Pengguna</p>
            </div>
          </div>
        </div>

        {/* Metode Keamanan - CENTER */}
        <div className="flex flex-col items-center flex-1 max-w-xs">
          <div className="w-full min-h-[180px] bg-indigo-50 rounded-2xl flex flex-col items-center justify-center p-4 border-4 border-indigo-500 shadow-lg">
            <Shield className="w-14 h-14 text-indigo-600 mb-3" />
            <p className="text-lg font-bold text-gray-800 text-center mb-3">Metode Keamanan</p>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-1">
                <Lock className="w-5 h-5 text-indigo-600" />
                <span className="text-sm font-semibold text-gray-800">Enkripsi</span>
              </div>
              <div className="flex items-center gap-1">
                <Key className="w-5 h-5 text-indigo-600" />
                <span className="text-sm font-semibold text-gray-800">Autentikasi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Faktor Kepercayaan */}
        <div className="flex flex-col items-center flex-1 max-w-xs">
          <div className="w-full min-h-[180px] bg-teal-50 rounded-2xl flex flex-col items-center justify-center p-4 border-4 border-teal-400 shadow-lg">
            <User className="w-12 h-12 text-teal-600 mb-3" />
            <p className="text-base font-bold text-gray-800 text-center mb-3">Faktor<br/>Kepercayaan</p>
            <div className="text-xs text-gray-700 text-left w-full px-2">
              <p>• Kebijakan Privasi</p>
              <p>• Reputasi Layanan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow pointing down from center */}
      <div className="flex justify-center mb-8">
        <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-indigo-500"></div>
      </div>

      {/* Bottom Row - Output */}
      <div className="flex justify-center">
        <div className="flex flex-col items-center max-w-md">
          <div className="w-full min-h-[140px] bg-orange-50 rounded-2xl flex flex-col items-center justify-center p-6 border-4 border-orange-400 shadow-lg">
            <CheckCircle className="w-14 h-14 text-orange-600 mb-3" />
            <p className="text-lg font-bold text-gray-800 text-center">Rasa Aman Mahasiswa</p>
            <p className="text-sm text-gray-600 text-center mt-2">dalam menyimpan dan mengelola<br/>data akademik di cloud computing</p>
          </div>
        </div>
      </div>

    </div>

    {/* Caption */}
    <div className="text-center mt-6">
      <p className="text-sm italic text-gray-600">Gambar 2.3 Kerangka Konseptual</p>
    </div>

    {/* Description */}
    <div className="mt-8 space-y-4 text-gray-700 text-justify">
      <p>
        <span className="font-semibold">1.</span> Kerangka konseptual menggambarkan hubungan antara mahasiswa Ilmu Komputer, layanan cloud computing, dan data akademik yang saling berinteraksi dalam konteks keamanan data.
      </p>
      <p>
        <span className="font-semibold">2.</span> Tiga faktor utama yang mempengaruhi rasa aman mahasiswa adalah: <span className="font-semibold">kesadaran keamanan</span> (meliputi literasi digital dan pengalaman pengguna), <span className="font-semibold">metode keamanan</span> (enkripsi dan autentikasi), serta <span className="font-semibold">faktor kepercayaan</span> (kebijakan privasi dan reputasi layanan).
      </p>
      <p>
        <span className="font-semibold">3.</span> Metode keamanan menjadi komponen sentral yang menghubungkan antara kesadaran pengguna dan kepercayaan terhadap layanan, dimana penerapan enkripsi dan autentikasi yang efektif akan meningkatkan persepsi keamanan.
      </p>
      <p>
        <span className="font-semibold">4.</span> Hasil akhir yang diharapkan adalah meningkatnya rasa aman mahasiswa dalam menyimpan dan mengelola data akademik di layanan cloud computing melalui penerapan metode keamanan yang efektif dan didukung oleh kesadaran serta kepercayaan yang tinggi.
      </p>
    </div>
  </div>
</div>


);
}