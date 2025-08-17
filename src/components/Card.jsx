import React from "react";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";

const Card = (props) => {
  let course = props.course;
  let likedcourses = props.likedcourses;
  let setlikedcourses = props.setlikedcourses;

  function clickhandler() {
    if (likedcourses.includes(course.id)) {
      //it means that course are already liked
      //remove from likedcourse if already liked
      setlikedcourses((prev) => prev.filter((cid) => cid !== course.id)); // it filter all the course whose id not equal to liked course

      toast.warning("dislike successfully");
    } else {
      //if course are not liked
      if (likedcourses.length === 0) {
        //likedcourse m insert ker denge current course ko
        setlikedcourses([course]);
      } else {
        //if non -empty
        setlikedcourses((prev) => [...prev, course.id]);
      }
      toast.success("liked succesfully");
    }
  }

  return (
    <div className="w-[300px] bg-gray-600  text-white rounded-md overflow-hidden ">
      <div className="relative">
        <img src={course.image.url}></img>
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-22px] grid place-items-center">
          <button onClick={clickhandler}>
            {likedcourses.includes(course.id) ? (
              <FcLike fontSize="1.75rem" />
            ) : (
              <FcLikePlaceholder fontSize="1.75rem" />
            )}
          </button>
        </div>
      </div>

      <div className="p-4 space-y-1">
        <p className="font-bold leading-6">{course.title}</p>
        <p>{course.description.substring(0,130) + "...."}</p>
      </div>
    </div>
  );
};

export default Card;
