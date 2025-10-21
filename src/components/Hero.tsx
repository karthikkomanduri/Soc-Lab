import heroImage from "@/assets/hero-indian.jpg";

const Hero = () => {
  return (
    <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
      </div>
      
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl animate-fade-in">
          Crave Nest
        </h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-8 drop-shadow-lg">
          Authentic Indian flavors prepared with traditional recipes and finest spices
        </p>
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
    </div>
  );
};

export default Hero;
