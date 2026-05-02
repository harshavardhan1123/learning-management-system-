import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import "video-react/dist/video-react.css";
import { useLocation } from "react-router-dom";
import { BigPlayButton, Player } from "video-react";

import { markLectureAsComplete } from "../../../services/operations/courseDetailsAPI.service";
import { updateCompletedLectures } from "../../../slices/viewCourseSlice";
import IconBtn from "../../common/IconBtn";

const VideoDetails = () => {
  const { courseId, sectionId, subSectionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const playerRef = useRef(null);
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { courseSectionData, courseEntireData, completedLectures } =
    useSelector((state) => state.viewCourse);

  const [videoData, setVideoData] = useState(null);
  const [previewSource, setPreviewSource] = useState("");
  const [videoEnded, setVideoEnded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sliderVal, setSliderVal] = useState(0);

  useEffect(() => {
    (async () => {
      if (!courseSectionData.length) return;
      if (!courseId || !sectionId || !subSectionId) {
        navigate(`/dashboard/enrolled-courses`);
      } else {
        const filteredData = courseSectionData.filter(
          (course) => course._id === sectionId
        );

        const filteredVideoData = filteredData?.[0]?.subSection?.filter(
          (data) => data._id === subSectionId
        );

        setVideoData(filteredVideoData?.[0]);
        setPreviewSource(courseEntireData.thumbnail);
        setVideoEnded(false);
      }
    })();
  }, [courseSectionData, courseEntireData, location.pathname]);

  const isFirstVideo = () => {
    const currentSectionIndx = courseSectionData.findIndex(
      (data) => data._id === sectionId
    );

    const currentSubSectionIndx = courseSectionData?.[
      currentSectionIndx
    ]?.subSection?.findIndex((data) => data._id === subSectionId);

    if (currentSectionIndx === 0 && currentSubSectionIndx === 0) {
      return true;
    } else {
      return false;
    }
  };

  const goToNextVideo = () => {

    const currentSectionIndx = courseSectionData.findIndex(
      (data) => data._id === sectionId
    );

    const noOfSubsections =
      courseSectionData?.[currentSectionIndx]?.subSection?.length || 0;

    const currentSubSectionIndx = courseSectionData?.[
      currentSectionIndx
    ]?.subSection?.findIndex((data) => data._id === subSectionId);

    if (currentSubSectionIndx !== noOfSubsections - 1) {
      const nextSubSectionId =
        courseSectionData[currentSectionIndx].subSection[
          currentSubSectionIndx + 1
        ]._id;
      navigate(
        `/view-course/${courseId}/section/${sectionId}/sub-section/${nextSubSectionId}`
      );
    } else {
      const nextSectionId = courseSectionData[currentSectionIndx + 1]._id;
      const nextSubSectionId =
        courseSectionData[currentSectionIndx + 1].subSection[0]._id;
      navigate(
        `/view-course/${courseId}/section/${nextSectionId}/sub-section/${nextSubSectionId}`
      );
    }
  };

  const isLastVideo = () => {
    const currentSectionIndx = courseSectionData.findIndex(
      (data) => data._id === sectionId
    );

    const noOfSubsections =
      courseSectionData?.[currentSectionIndx]?.subSection?.length || 0;

    const currentSubSectionIndx = courseSectionData?.[
      currentSectionIndx
    ]?.subSection?.findIndex((data) => data._id === subSectionId);

    if (
      currentSectionIndx === courseSectionData.length - 1 &&
      currentSubSectionIndx === noOfSubsections - 1
    ) {
      return true;
    } else {
      return false;
    }
  };

  const goToPrevVideo = () => {

    const currentSectionIndx = courseSectionData.findIndex(
      (data) => data._id === sectionId
    );

    const currentSubSectionIndx = courseSectionData?.[
      currentSectionIndx
    ]?.subSection?.findIndex((data) => data._id === subSectionId);

    if (currentSubSectionIndx !== 0) {
      const prevSubSectionId =
        courseSectionData[currentSectionIndx].subSection[
          currentSubSectionIndx - 1
        ]._id;
      navigate(
        `/view-course/${courseId}/section/${sectionId}/sub-section/${prevSubSectionId}`
      );
    } else {
      const prevSectionId = courseSectionData[currentSectionIndx - 1]._id;
      const prevSubSectionLength =
        courseSectionData[currentSectionIndx - 1].subSection.length;
      const prevSubSectionId =
        courseSectionData[currentSectionIndx - 1].subSection[
          prevSubSectionLength - 1
        ]._id;
      navigate(
        `/view-course/${courseId}/section/${prevSectionId}/sub-section/${prevSubSectionId}`
      );
    }
  };

  const handleLectureCompletion = async (percentage = 100) => {
    setLoading(true);
    const res = await markLectureAsComplete(
      { courseId: courseEntireData?._id || courseId, subSectionId: subSectionId, manualProgress: percentage },
      token
    );
    if (res) {
      if (percentage === 100) {
        dispatch(updateCompletedLectures(subSectionId));
      }
      navigate("/dashboard/enrolled-courses");
    }
    setLoading(false);
  };

  const getFallbackVideo = (courseName = "") => {
    const name = courseName.toLowerCase();
    if (name.includes("python")) return "https://www.youtube.com/embed/rfscVS0vtbw";
    if (name.includes("react")) return "https://www.youtube.com/embed/bMknfKXIFA8";
    if (name.includes("java")) return "https://www.youtube.com/embed/eIrMbAQSU34";
    if (name.includes("node") || name.includes("express")) return "https://www.youtube.com/embed/Oe421EPjeBE";
    if (name.includes("web") || name.includes("html") || name.includes("css")) return "https://www.youtube.com/embed/mU6anWqZJcc";
    return "https://www.youtube.com/embed/zJSY8tbf_ys"; 
  };

  return (
    <div className="w-full mx-auto mt-40 sm:mt-20 lg:mt-10 flex flex-col gap-5 text-white">
      {!videoData ? (
        <iframe
          width="100%"
          height="100%"
          className="aspect-video rounded-md"
          src={getFallbackVideo(courseEntireData?.courseName)}
          title="Course Fallback Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <Player
          ref={playerRef}
          aspectRatio="16:9"
          playsInline
          onEnded={() => setVideoEnded(true)}
          src={videoData?.videoUrl}
        >
          <BigPlayButton position="center" />
          {/* Render When Video Ends */}
          {videoEnded && (
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgb(0, 0, 0), rgba(0,0,0,0.7), rgba(0,0,0,0.5), rgba(0,0,0,0.1)",
              }}
              className="full absolute inset-0 z-[100] grid h-full place-content-center font-inter"
            >
              {!completedLectures.includes(subSectionId) && (
                <IconBtn
                  disabled={loading}
                  onClick={handleLectureCompletion}
                  text={!loading ? "Mark As Completed" : "Loading..."}
                  customClasses="text-xl max-w-max px-4 mx-auto"
                />
              )}
              <IconBtn
                disabled={loading}
                onClick={() => {
                  if (playerRef?.current) {
                    playerRef?.current?.seek(0);
                    setVideoEnded(false);
                  }
                }}
                text="Rewatch"
                customClasses="text-xl max-w-max px-4 mx-auto mt-2"
              />
              <div className="mt-10 flex min-w-[250px] justify-center gap-x-4 text-xl">
                {!isFirstVideo() && (
                  <button
                    disabled={loading}
                    onClick={goToPrevVideo}
                    className="blackButton"
                  >
                    Prev
                  </button>
                )}
                {!isLastVideo() && (
                  <button
                    disabled={loading}
                    onClick={goToNextVideo}
                    className="blackButton"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          )}
        </Player>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-b border-richblack-600">
        <div className="flex items-center gap-4 w-full sm:w-1/2">
          <label className="text-richblack-100 font-medium whitespace-nowrap">Estimated Progress:</label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderVal || (completedLectures.includes(subSectionId) ? 100 : 0)}
            className="w-full cursor-pointer accent-yellow-50"
            onChange={(e) => setSliderVal(parseInt(e.target.value))}
            onMouseUp={() => handleLectureCompletion(sliderVal)}
            onTouchEnd={() => handleLectureCompletion(sliderVal)}
          />
          <span className="text-yellow-50 font-bold">{sliderVal || (completedLectures.includes(subSectionId) ? 100 : 0)}%</span>
        </div>
        {!completedLectures.includes(subSectionId) ? (
          <IconBtn
            disabled={loading}
            onClick={() => handleLectureCompletion(100)}
            text={!loading ? "Mark As Completed" : "Loading..."}
            customClasses="max-w-max px-6"
          />
        ) : (
          <IconBtn
            disabled={loading}
            onClick={() => handleLectureCompletion(100)}
            text="Update Progress"
            customClasses="max-w-max px-6 bg-caribbeangreen-200"
          />
        )}
      </div>

      <h1 className="mt-4 text-3xl font-semibold">{videoData?.title}</h1>
      <p className="pb-6">{videoData?.description}</p>
    </div>
  );
};

export default VideoDetails;
