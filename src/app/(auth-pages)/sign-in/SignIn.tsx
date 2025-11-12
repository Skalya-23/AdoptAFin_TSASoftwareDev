"use client";
import { Suspense } from "react";
import { Fish } from "lucide-react";
import SignInLeft from "./SignInLeft";
import SignInComponent from "./SignInComponent";

export const SignInPage = () => {
  return (
    <div className="absolute h-screen w-screen flex flex-col justify-center md:justify-start md:flex-row overflow-hidden bg-[#0A0A0A] md:pe-10">
      <div className="relative hidden md:flex md:w-2/3 bg-[linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_100%)] p-12 flex-col justify-between">
        <div className="absolute inset-0 z-0 ">
          <div className="absolute right-0 top-0 h-full w-full bg-[linear-gradient(to_right,rgba(0,0,0,0.9)_70%,rgba(10,10,10,1))] z-10"></div>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          >
            <source
              src="https://videos.pexels.com/video-files/2556513/2556513-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
            {/* Fallback image in case video fails to load */}
            <div
              style={{
                backgroundImage:
                  "url('https://images.pexels.com/photos/3873951/pexels-photo-3873951.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
              }}
              className="h-full w-full bg-cover bg-center"
            ></div>
          </video>
        </div>
        <div />
        <SignInLeft />
        <div className="relative z-10 flex items-center space-x-2 text-gray-400">
          <Fish size={14} className="text-cyan-400" />
          <span className="text-sm">
            © 2025 Adopt-a-Fin. All rights reserved.
          </span>
        </div>
      </div>
      <div className="w-full md:w-1/2 p-6 flex items-center justify-center self-center">
        <div className="w-full max-w-md">
          <Suspense fallback={<div>Loading sign in...</div>}>
            <SignInComponent />
          </Suspense>
        </div>
      </div>
    </div>
  );
};