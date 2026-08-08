const RestaurantCardShimmer = () => {
  return (
    <div
      className="
        flex flex-wrap
        mt-20
        gap-8
      "
    >
      {Array(12)
        .fill(0)
        .map((_, index) => (
          <div
            key={index}
            className="
              w-55
            "
          >
            {/* Image */}
            <div
              className="
                h-35 w-full
                rounded-xl
                shimmer
              "
            />

            {/* Restaurant name */}
            <div
              className="
                h-5 w-3/4
                mt-4
                rounded
                shimmer
              "
            />

            {/* Rating + time */}
            <div
              className="
                flex
                mt-3
                gap-3
              "
            >
              <div
                className="
                  h-4 w-14
                  rounded
                  shimmer
                "
              />
              <div
                className="
                  h-4 w-20
                  rounded
                  shimmer
                "
              />
            </div>

            {/* Cuisine */}
            <div
              className="
                h-4 w-full
                mt-3
                rounded
                shimmer
              "
            />

            {/* Location */}
            <div
              className="
                h-4 w-1/2
                mt-2
                rounded
                shimmer
              "
            />
          </div>
        ))}
    </div>
  );
};

export default RestaurantCardShimmer;
