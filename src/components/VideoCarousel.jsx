import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { hightlightsSlides } from '../constants';
import { pauseImg, playImg, replayImg } from '../utils';

const VideoCarousel = () => {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const [loadedData, setLoadedData] = useState([]);
  const [completedVideos, setCompletedVideos] = useState([]);

  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    videoPlaying: true, // autoplay enabled
    isLastVideo: false
  });

  const { videoId, videoPlaying, startPlay, isLastVideo } = video;

  // Slide animation
  useGSAP(() => {
    gsap.to("#slider", {
      x: `-${100 * videoId}%`,
      duration: 1.2,
      ease: "power2.inOut"
    });
  }, [videoId]);

  // Animate progress bars
  useEffect(() => {
    const currentVideo = videoRef.current[videoId];
    const currentProgressBar = videoSpanRef.current[videoId];

    if (currentVideo && currentProgressBar) {
      // Reset current bar (on switch)
      gsap.set(currentProgressBar, { scaleX: 0 });

      const updateProgress = () => {
        if (currentVideo.duration && !isNaN(currentVideo.duration)) {
          const progress = currentVideo.currentTime / currentVideo.duration;

          // If video already completed, keep progress bar full
          if (completedVideos.includes(videoId)) {
            gsap.to(currentProgressBar, {
              scaleX: 1,
              duration: 0.3,
              ease: "linear"
            });
          } else {
            gsap.to(currentProgressBar, {
              scaleX: progress,
              duration: 0.3,
              ease: "linear"
            });
          }
        }
      };

      currentVideo.addEventListener("timeupdate", updateProgress);
      currentVideo.addEventListener("loadedmetadata", updateProgress);

      // Reset other bars if not completed
      videoSpanRef.current.forEach((bar, i) => {
        if (i !== videoId && bar && !completedVideos.includes(i)) {
          gsap.set(bar, { scaleX: 0 });
        }
      });

      return () => {
        currentVideo.removeEventListener("timeupdate", updateProgress);
        currentVideo.removeEventListener("loadedmetadata", updateProgress);
      };
    }
  }, [videoId, videoPlaying, completedVideos]);

  const handleLoadedMetadata = (i, e) => {
    setLoadedData((prev) => [...prev, e]);

    if (i === 0 && videoPlaying && !startPlay) {
      setVideo((prev) => ({ ...prev, startPlay: true }));
      videoRef.current[0]?.play();
    }
  };

  useEffect(() => {
    if (loadedData.length > 0) {
      const currentVideo = videoRef.current[videoId];
      if (currentVideo) {
        if (!videoPlaying) {
          currentVideo.pause();
        } else if (startPlay) {
          currentVideo.play().catch(() => {});
        }
      }
    }
  }, [videoId, videoPlaying, loadedData, startPlay]);

  const handleProcess = (type, i) => {
    switch (type) {
      case 'video-end':
        setVideo(prev => ({
          ...prev,
          videoId: i + 1,
          isEnd: true
        }));

        // Mark current video as completed
        setCompletedVideos(prev => {
          if (!prev.includes(i)) {
            return [...prev, i];
          }
          return prev;
        });

        break;

      case 'video-reset':
        setVideo({
          isEnd: false,
          startPlay: true,
          videoId: 0,
          videoPlaying: true,
          isLastVideo: false
        });

        // Clear completed videos
        setCompletedVideos([]);

        // Reset all progress bars
        videoSpanRef.current.forEach((bar) => {
          if (bar) {
            gsap.set(bar, { scaleX: 0 });
          }
        });

        break;

      case 'video-last':
        setVideo(prev => ({
          ...prev,
          isLastVideo: true,
          videoPlaying: false
        }));
        break;

      case 'pause':
        setVideo(prev => ({
          ...prev,
          videoPlaying: false
        }));
        break;

      case 'play':
        setVideo(prev => ({
          ...prev,
          videoPlaying: true,
          startPlay: true
        }));
        break;

      default:
        return;
    }
  };

  return (
    <>
      {/* Video Slider */}
      <div className="w-full overflow-hidden mb-20">
        <div id="slider" className="flex transition-transform duration-1000">
          {hightlightsSlides.map((item, i) => (
            <div key={item.id || i} className="min-w-full flex justify-center">
              <div className="relative sm:w-[70vw] w-[88vw] md:h-[70vh] sm:h-[50vh] h-[35vh]">
                <video
                  className="w-full h-full object-cover rounded-3xl"
                  muted
                  playsInline
                  preload="auto"
                  ref={(el) => (videoRef.current[i] = el)}
                  onPlay={() =>
                    setVideo(prev => ({ ...prev, videoPlaying: true, startPlay: true }))
                  }
                  onEnded={() => {
                    if (i === hightlightsSlides.length - 1) {
                      handleProcess('video-last');
                    } else {
                      handleProcess('video-end', i);
                    }
                  }}
                  onLoadedMetadata={(e) => handleLoadedMetadata(i, e)}
                >
                  <source src={item.video} type="video/mp4" />
                </video>

                {/* Text overlay */}
                <div className="absolute top-12 left-[5%] z-10">
                  {item.textLists.map((text, index) => (
                    <p key={index} className={`md:text-2xl text-xl font-medium ${index !== 0 ? 'mt-2' : ''}`}>
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls and Progress Bars */}
      <div className="relative flex items-center justify-center pb-10">
        <div className="flex items-center justify-center py-5 px-7 bg-gray-300 backdrop-blur rounded-full">
          {hightlightsSlides.map((_, i) => (
            <div key={i} className="relative mx-2">
              <div
                className="relative w-12 h-3 rounded-full bg-gray-200 overflow-hidden cursor-pointer group"
                onClick={() =>
                  setVideo(prev => ({
                    ...prev,
                    videoId: i,
                    videoPlaying: true,
                    startPlay: true,
                    isLastVideo: false
                  }))
                }
              >
                {/* Background track */}
                <div className={`absolute top-0 left-0 w-full h-full rounded-full transition-colors duration-300 ${i === videoId ? 'bg-gray-400' : 'bg-gray-300'}`} />

                {/* Animated fill bar */}
                <div
                  ref={(el) => (videoSpanRef.current[i] = el)}
                  className="absolute top-0 left-0 h-full bg-white rounded-full z-10"
                  style={{
                    transform: 'scaleX(0)',
                    transformOrigin: 'left',
                    width: '100%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          className="control-btn hover:scale-105 ml-[7px] transition-transform duration-200"
          onClick={
            isLastVideo
              ? () => handleProcess('video-reset')
              : !videoPlaying
                ? () => handleProcess('play')
                : () => handleProcess('pause')
          }
        >
          <img
            src={isLastVideo ? replayImg : !videoPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "replay" : !videoPlaying ? "play" : "pause"}
          />
        </button>
      </div>
    </>
  );
};

export default VideoCarousel;
