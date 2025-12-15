import React from 'react';
import { Article } from '../types';
import { ArrowRightIcon } from './Icons';

interface ArticleCardProps {
  article: Article;
  large?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, large }) => {
  if (large) {
    return (
      <div className="group cursor-pointer col-span-1 md:col-span-2 lg:col-span-3 mb-12 relative overflow-hidden">
        <div className="relative overflow-hidden rounded-xl aspect-[16/9] md:aspect-[2.5/1] bg-black mb-6">
           <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 md:p-12">
               <span className="text-white/80 text-sm font-mono uppercase tracking-widest mb-2">{article.category}</span>
               <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-white mb-2 max-w-3xl">
                {article.title}
               </h2>
               <div className="h-px w-24 bg-white/50 mt-4 group-hover:w-48 transition-all duration-500"></div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group cursor-pointer flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
      <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100 mb-4 shadow-sm group-hover:shadow-md transition-shadow">
        <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
             <ArrowRightIcon />
        </div>
      </div>
      <div className="flex flex-col flex-1 justify-between">
        <div>
           <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 bg-black rounded-full"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{article.category}</span>
           </div>
           <h3 className="text-xl font-bold leading-tight mb-2 group-hover:underline decoration-2 underline-offset-4">
            {article.title}
          </h3>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-500 font-mono flex justify-between">
          <span>{article.date}</span>
          <span className="group-hover:text-black transition-colors">Read Case Study →</span>
        </div>
      </div>
    </div>
  );
};
