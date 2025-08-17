import React, { useState } from "react";
import Card from "./Card";

const Cards = (props) => {
  let courses = props.courses;
  let category = props.category;
  const [likedcourses, setlikedcourses] = useState([]);

  //return you a list of all courses received from api call
  const getcourses = () => {
    if(category === 'All'){
       let allcourses = [];
    Object.values(courses).forEach((coursecategory) => {
      coursecategory.forEach((course) => {
        allcourses.push(course);
      });
    });
    return allcourses;
    }
    else{
      return courses[category];
    }
   
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getcourses().map((course) => {
        return (
          <Card
            key={course.id}
            likedcourses={likedcourses}
            setlikedcourses={setlikedcourses}
            course={course}
          />
        );
      })}
    </div>
  );
};

export default Cards;
