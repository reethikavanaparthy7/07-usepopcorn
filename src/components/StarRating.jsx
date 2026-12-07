import { useState } from "react";
import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

function StarRating({ rating, handleSubmit, style, max = 10 }) {
  let stars = new Array(max).fill();
  let [hover, setHover] = useState(0);
  return (
    <div className="flex flex-row gap-2">
      {stars.map((star, index) =>
        index < (hover || rating) ? (
          <FaStar
            key={index}
            style={style}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(0)}
            onClick={() => {
              handleSubmit(index);
            }}
          />
        ) : (
          <CiStar
            style={style}
            key={index}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(0)}
            onClick={() => {
              handleSubmit(index);
            }}
          />
        ),
      )}
      <div
        className="flex items-center px-4"
        style={{ ...style, fontSize: "20" }}
      >
        {hover || rating}
      </div>
    </div>
  );
}

export default StarRating;
