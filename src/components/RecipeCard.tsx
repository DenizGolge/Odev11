type RecipeCardProps = {
    name: string;
    image: string;
    category: string;
    area: string;
};


const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


const RecipeCard = ({ name, image, category, area }: RecipeCardProps) => {
    return (
     <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col">
       <div className="relative">
        
         <img className="w-full h-48 object-cover" src={image} alt={name} />
        
         <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
           {category}
         </span>
       </div>
       <div className="p-5 flex flex-col flex-grow">
        
         <h2 className="text-xl font-bold text-gray-800 mb-4 truncate flex-grow" title={name}>{name}</h2>
         <div className="flex justify-between items-center text-sm text-gray-600 mt-auto">
        
           <div className="flex items-center">
             <ClockIcon />
             <span>30 min</span>
           </div>
        
           <div className="flex items-center">
             <UserIcon />
             <span>{area}</span>
           </div>
         </div>
       </div>
     </div>
   );
 };

export default RecipeCard;
