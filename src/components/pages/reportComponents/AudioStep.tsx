import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Mic, Play, Pause, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

interface AudioStepProps {
  formData: any;
  setFormData: (data: any) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function AudioStep({ formData, setFormData, onNext, onPrev }: AudioStepProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [dragOver, setDragOver] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        setFormData({ ...formData, audioFile: blob });
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  };

  const playAudio = () => {
    if (audioBlob) {
      const audioUrl = URL.createObjectURL(audioBlob);
      audioRef.current = new Audio(audioUrl);
      audioRef.current.play();
      setIsPlaying(true);
      
      audioRef.current.onended = () => {
        setIsPlaying(false);
      };
    }
  };

  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleFileUpload = (file: File) => {
    if (file.type.startsWith('audio/')) {
      setFormData({ ...formData, audioFile: file });
      setAudioBlob(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isValid = formData.audioFile || audioBlob;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white mb-2">
          Audio Upload & Preview
        </h2>
        <p className="text-ocean-300">
          Upload an audio file or record live. Recommended duration: 10-30 seconds. 
          Minimize wind and hull noise for best quality.
        </p>
      </div>

      <div className="space-y-6">
        {/* Recording Section */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Mic size={20} />
            Record Audio
          </h3>
          
          <div className="flex items-center gap-4">
            <motion.button
              onClick={isRecording ? stopRecording : startRecording}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                isRecording 
                  ? 'bg-coral-500 hover:bg-coral-600' 
                  : 'bg-teal-500 hover:bg-teal-600'
              }`}
            >
              <Mic size={24} className="text-white" />
            </motion.button>
            
            {isRecording && (
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 bg-coral-400 rounded-full"
                />
                <span className="text-white font-mono text-lg">
                  {formatTime(recordingTime)}
                </span>
                <span className="text-ocean-300">Recording...</span>
              </div>
            )}
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Upload size={20} />
            Upload Audio File
          </h3>
          
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragOver 
                ? 'border-teal-400 bg-teal-400/10' 
                : 'border-white/20 hover:border-white/30'
            }`}
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
          >
            <Upload size={32} className="mx-auto text-ocean-400 mb-4" />
            <p className="text-white mb-2">
              Drag and drop audio file here, or click to browse
            </p>
            <p className="text-sm text-ocean-400 mb-4">
              Supported formats: WAV, MP3, M4A (Max size: 50MB)
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
              className="hidden"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-white border border-white/20 transition-colors"
            >
              Choose File
            </motion.button>
          </div>
        </div>

        {/* Audio Preview */}
        {(audioBlob || formData.audioFile) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-teal-500/10 rounded-xl p-6 border border-teal-500/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle size={20} className="text-teal-400" />
              <h3 className="text-lg font-semibold text-white">Audio Ready</h3>
            </div>
            
            <div className="flex items-center gap-4">
              <motion.button
                onClick={isPlaying ? pauseAudio : playAudio}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 bg-teal-500 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors"
              >
                {isPlaying ? <Pause size={20} className="text-white" /> : <Play size={20} className="text-white ml-1" />}
              </motion.button>
              
              <div className="flex-1">
                <div className="text-white font-medium">
                  {formData.audioFile?.name || 'Recorded Audio'}
                </div>
                <div className="text-sm text-ocean-300">
                  Ready for submission
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <motion.button
          onClick={onPrev}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full text-white font-semibold border border-white/20 transition-all duration-200"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </motion.button>

        <motion.button
          onClick={onNext}
          disabled={!isValid}
          whileHover={isValid ? { scale: 1.05 } : {}}
          whileTap={isValid ? { scale: 0.95 } : {}}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-ocean-700 disabled:to-ocean-800 px-6 py-3 rounded-full text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Continue</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}