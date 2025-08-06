import React from 'react';
import { Star } from 'lucide-react';

const ReviewCard = ({ reviewer, rating, comment, date }) => {
  const filledStars = Math.round(rating);

  return (
    <div className="bg-white p-5 rounded shadow hover:shadow-md transition space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{reviewer}</h3>
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, idx) =>
            idx < filledStars ? (
              <Star key={idx} size={16} className="text-yellow-500 fill-yellow-500" />
            ) : (
              <Star key={idx} size={16} className="text-gray-300" />
            )
          )}
        </div>
      </div>
      <p className="text-gray-700 text-sm">{comment}</p>
      <p className="text-gray-500 text-xs">{date}</p>
    </div>
  );
};

export default ReviewCard;