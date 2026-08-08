const CategoryShimmer = () => {
  return (
    <div
      className="
        flex
        mt-5
        gap-8
      "
    >
      {Array(7)
        .fill(0)
        .map((_, index) => (
          <div
            key={index}
            className="
              flex flex-col items-center
              w-28
              gap-3
            "
          >
            {/* image circle */}
            <div
              className="
                h-24 w-24
                rounded-full
                shimmer
              "
            />

            {/* title */}
            <div
              className="
                h-5 w-24
                rounded
                shimmer
              "
            />
          </div>
        ))}
    </div>
  );
};

export default CategoryShimmer;
