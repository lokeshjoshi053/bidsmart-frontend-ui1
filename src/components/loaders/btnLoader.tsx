export const BtnLoader = () => {
  return (
    <div className="w-3 h-3 border border-solid border-bgColor7 border-t-transparent border-b-transparent rounded-full rotate-animation"></div>
  );
};

export const PageLoading = () => {
  return (
    <div className="mt-12 flex space-x-2 justify-center items-center">
      <div className="h-8 w-8 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="h-8 w-8 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="h-8 w-8 bg-white rounded-full animate-bounce"></div>
    </div>
  );
};
