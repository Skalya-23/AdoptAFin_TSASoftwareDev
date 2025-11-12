"use client";

import { Suspense, useEffect, useState } from "react";
import SignUpComponent from "./SignUpComponent";
import { Fish } from "lucide-react";
import SignUpLeft from "./SignUpLeft";
// import { LoadingScreen } from "@/components/loading/MainLoading";

export const SignUpPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  });
  return (
    <>
      {loading ? (
        // <LoadingScreen />
        <></>
      ) : (
        <div className="absolute h-screen w-screen flex flex-col justify-center md:justify-start md:flex-row overflow-hidden bg-[#0A0A0A] md:pe-10">
          {/* Left side with form */}
          <div className="relative hidden md:flex md:w-2/3 bg-[linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_100%)] p-12 flex-col justify-between">
            <div className="absolute inset-0 z-0 ">
              <div className="absolute right-0 top-0 h-full w-full bg-[linear-gradient(to_right,rgba(0,0,0,0.9)_70%,rgba(10,10,10,1))] z-10"></div>
              
              {/* Replace the background image div with video */}
              <video
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
                onError={(e) => console.log('Video error:', e)}
                onLoadStart={() => console.log('Video loading started')}
              >
                {/* Try multiple video sources */}
                <source
                  src="https://videos.pexels.com/video-files/2556513/2556513-hd_1920_1080_25fps.mp4"
                  type="video/mp4"
                />
                <source
                  src="https://videos.pexels.com/video-files/2556513/2556513-sd_640_360_25fps.mp4"
                  type="video/mp4"
                />
                {/* Fallback background image if video fails */}
                <div 
                  className="h-full w-full bg-cover bg-center"
                  style={{
                    backgroundImage: "url('https://images.pexels.com/photos/4913313/pexels-photo-4913313.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"
                  }}
                ></div>
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="relative z-10"></div>

            <SignUpLeft />

            <div className="relative z-10 flex items-center space-x-2 text-gray-400">
              <Fish size={14} className="text-cyan-400" />
              <span className="text-sm">
                © 2025 Adopt-a-Fin. All rights reserved.
              </span>
            </div>
          </div>
          <div className="w-full md:w-1/2 p-6 flex items-center justify-center order-2 md:order-1">
            <Suspense fallback={<div>Loading sign up...</div>}>
              <SignUpComponent />
            </Suspense>
          </div>
        </div>
      )}
    </>
  );
};