'use client';

export default function SurveillanceGrid() {
  return (
    <div 
      className="relative h-full w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/login-bg.png)' }}
    >

      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        {/* Copyright Text */}
        <div className="text-center">
          <p className="text-xs text-white">© 2025 American Virtual Monitoring</p>
        </div>
      </div>
    </div>
  );
}
