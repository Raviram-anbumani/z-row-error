import { useState, useRef } from "react";
import "./FeaturedVideos.css";
import Reveal from "../Reveal/Reveal";

function FeaturedVideos() {
  const videos = [
    {
      title: "Sirruki Vaasam Revisited (Live Cover)",
      videoId: "9V6L3N2spFk",
    },
    {
      title: "Highways '26 Drum Solo - SVCE Cultural Fest",
      videoId: "KdsOxLp6uTk",
    },
    {
      title: "Gehra Hua x Annul Maelae - JAM Session",
      videoId: "Y41xbUEGzOM",
    },
  ];

  // Default video shown whenever page loads
  const [activeVideo, setActiveVideo] = useState(videos[0]);
  const playerRef = useRef(null);

  return (
    <Reveal>
      <section id="videos" className="featured-videos">
        <div className="videos-header">
          <span>FEATURED PERFORMANCES</span>

          <h2>Experience Z_row Error Live</h2>

          <p>
            A glimpse into our stage performances,
            musical versatility and audience engagement.
          </p>
        </div>

        {/* Main Video */}
        <div ref={playerRef} className="featured-video-main">
          <iframe
            src={`https://www.youtube.com/embed/${activeVideo.videoId}`}
            title={activeVideo.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video Thumbnails */}
        <div className="video-grid">
          {videos.map((video, index) => (
            <div
              key={index}
              className={`video-card ${
                activeVideo.videoId === video.videoId ? "active" : ""
              }`}
              onClick={() => {
                setActiveVideo(video);
                  setTimeout(() => {

                    const playerPosition =
                      playerRef.current.getBoundingClientRect().top +
                      window.pageYOffset;

                    window.scrollTo({
                      top: playerPosition - 120,
                      behavior: "smooth"
                    });

                  }, 100);
              }}
            >
              <div className="video-thumbnail">
                <img
                  src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                  alt={video.title}
                />
              </div>

              <h4>{video.title}</h4>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

export default FeaturedVideos;