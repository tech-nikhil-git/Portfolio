import { ArrowBigRight } from 'lucide-react';
import React from 'react'

const Skill = () => {
    const skills = [
  {
    skillLogo: "https://i.pinimg.com/736x/21/6b/af/216baf74e897413f054e585f25d1b296.jpg",
    skill: "Web Design",
    aboutSkill: "Designing responsive, user-friendly, and modern websites tailored to brand identities.",
    readMore: "https://example.com/skills/web-design"
  },
  {
    skillLogo: "https://i.pinimg.com/736x/f2/9d/cf/f29dcfb08ccc07107ed484a866a32e8f.jpg",
    skill: "Mobile App Development",
    aboutSkill: "Building intuitive, high-performance cross-platform and native mobile applications.",
    readMore: "https://example.com/skills/mobile-app"
  },
  {
    skillLogo: "https://i.pinimg.com/736x/3f/4c/53/3f4c53df46f4348d22406e88a84400d9.jpg",
    skill: "UI/UX Design",
    aboutSkill: "Crafting wireframes, user flows, and interactive prototypes centered on seamless.",
    readMore: "https://example.com/skills/ui-ux-design"
  },
  {
    skillLogo: "https://i.pinimg.com/736x/fb/c4/dc/fbc4dc4ef0644f511c0dc6048030e380.jpg",
    skill: "Graphic Design",
    aboutSkill: "Creating visually compelling assets, logos, marketing materials.",
    readMore: "https://example.com/skills/graphic-design"
  }
];
  return (
    
    <div className='grid md:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 items-center mt-10 px-10 gap-10'>
      {skills.map(function(elem){
        return (
            <div className='flex flex-col gap-10 p-5 border border-white rounded-2xl hover:overflow-hidden hover:scale-110 hover:bg-purple-400 duration-300'>
                <img className='size-10 rounded-2xl' src={elem.skillLogo}></img>
                <h3 className='font-serif font-bold text-2xl'>{elem.skill}</h3>
                <h1  className='flex wrap font-mono'>{elem.aboutSkill}</h1>
                <a className='flex gap-2' href={elem.readmore}>Read more<ArrowBigRight /></a>
            </div>
            )
      })}
    </div>
  )
}

export default Skill
