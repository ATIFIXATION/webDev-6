const Loader = ({ height, width }) => {
  return (
    <div
      className="flex justify-center items-center"
      style={{ height: height || "100%", width: width || "100%" }}
    >
      <div
        className="w-12 h-12 rounded-full border-4 border-[#bd775c] border-t-transparent animate-spin"
        aria-label="Loading..."
      />
    </div>
  );
};

export default Loader;