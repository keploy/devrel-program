import Image from "next/image"
import { ReviewCard } from '../ui/Review-card'

const reviews = [
    {
        name: "Sanskriti Harmukh",
        work: "GitHub Campus Expert",
        profilePhoto: "/images/testimonials/sanskriti.jpg",
        review: "If you are someone who is looking forward to stepping into the domain of DevRel and is eager to learn its goals in an open source organization then we have a space created for you called Keploy's DevRel Cohort, to boost up your learning and enhance your way of approaching a solution to a problem being a DevRel"
    },
    {
        name: "Diganta Kr Banik",
        work: "Web developer",
        profilePhoto: "/images/testimonials/diganta.jpg",
        review: " DevRel was something new to me. I had a great experience during the cohort as a mentee and learnt a lot during the contribution period. If you want to experience what a DevRel is, this program is a really great opportunity to understand the roles and responsibilites of a devrel."
    },
    {
        name: "Jyotirmoy Roy",
        work: "IRLamigo",
        profilePhoto: "/images/testimonials/roy.jpg",
        review: "Participating in Keploy's DevRel Cohort as a mentee was an exceptional journey that enriched my knowledge and skills about DevRel role in an open-source company. The program helped me to effectively communicate with diverse stakeholders and understand the accountability of a DevRel. I'm grateful for the mentors' constant support and constructive feedback that aided me in making progress."
    },
    {
        name: "Animesh Pathak",
        work: "Gold MLSA",
        profilePhoto: "/images/testimonials/animesh.jpg",
        review: "My experience of DevRel Cohort 1.0 will forever resonate in my heart. I am able to improve my skills. All in all, the virtual atmosphere is simply uplifting and I am enjoying this work with such a great and impressive team!"
    },
    {
        name: "Shashwat Gupta",
        work: "Backend Developer",
        profilePhoto: "/images/testimonials/shashwat.jpg",
        review: "Keploy's DevRel Cohort has been a game-changer. Immersed in Developer Relations within open-source, I learned effective communication and the key role DevRel plays. Expert mentorship and collaborative peers enriched the journey. For those curious about DevRel's role in open-source, this program is an ideal gateway to explore and learn. "
    },
    {
        name: "Arindam Majumder",
        work: "DevRel @getpieces",
        profilePhoto: "/images/testimonials/barkatul.jpg",
        review: "It was a Great learning Experience and got to explore many aspects of DevRel. If you want to experience what a DevRel is, this program is a really great opportunity to understand the roles and responsibilites and how to navigate them."
    },

]

export const Community = () => {
    return (
        <section className="max-w-7xl w-full mx-auto flex flex-col justify-center items-center text-center px-6 py-20">
            <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">Community</span>
                <span className="text-xl">❤️</span>
            </div>

            <div className="mb-16">
                <h2 className="text-5xl md:text-7xl font-black text-slate-900 max-w-4xl mx-auto leading-[1.1] tracking-tighter">
                    Wanna know what it is <br className="hidden md:block" />
                    like to be a <span className="text-[#FF914D]">DevRel?</span>
                </h2>
                <p className="text-slate-500 mt-6 text-lg md:text-xl max-w-2xl mx-auto font-medium">
                    Hear directly from our alumni who have transitioned into the world of developer advocacy.
                </p>
            </div>

            <div className="w-full">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {reviews.map((item, index) => (
                        <ReviewCard
                            key={index}
                            name={item.name}
                            work={item.work}
                            profilePhoto={item.profilePhoto}
                            review={item.review}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
};