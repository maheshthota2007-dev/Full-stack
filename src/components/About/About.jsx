import home from '../../assets/about-img/home.png'
import education from '../../assets/about-img/education.png'
import experience from '../../assets/about-img/experinec.png'
import hobby from '../../assets/about-img/hobby.png'
import { FaUserGraduate } from "react-icons/fa6";
import { GiPerpendicularRings } from "react-icons/gi";
import { FaUsersGear } from "react-icons/fa6";
import './About.css'
import { FaHome } from 'react-icons/fa';
const About = () => {
    return (
        <div className="pt-20 pb-10 a-back">
            <div className='flex justify-center pt-12 mb-10' data-aos="fade-down">
                <h1 className='text-3xl font-bold text-white about-text'>About</h1>
            </div>
            <div className='hidden lg:block'>
                <div>
                    <div className="flex justify-end w-3/5 mb-2 padding">
                        <h1 className="w-10 p-2 font-bold text-center bg-white rounded-full num1" data-aos="zoom-in">1</h1>
                    </div>
                    <div className="flex pt-2 ">
                        <div className="w-1/2 p-3" data-aos="zoom-in-right">
                            <div className="ml-16 a-box a-color-box"
                            >
                                <span></span>
                                <div className='p-5 a-content h-60'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 font-bold text-green-400 border-b-2'><FaHome></FaHome>HOME</h1></div>
                                    <p>I am Mahesh Thota from Rly Koduru, Tirupati district, Andhra Pradesh, India. I am a Computer Science and Engineering student who is interested in Artificial Intelligence, software development, and building technology that solves real-world problems.</p>
                                </div>

                            </div>
                        </div>
                        <div className="a-border h-96" data-aos="fade-up">
                        </div>
                        <div className='flex justify-center w-1/2 text-white' data-aos="flip-right">
                            <img className=' w-72 h-72 moving-image' src={home} alt="" />
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-end w-3/5 mt-3 mb-2 padding">
                        <h1 className="w-10 p-2 font-bold text-center bg-white rounded-full num2" data-aos="zoom-in">2</h1>

                    </div>
                    <div className="">
                        <div className="flex justify-end ">
                            <div className='mr-52' data-aos="flip-left">
                                <img src={education} className='w-80 moving-image' alt="" />
                            </div>
                            <div className=" a-border h-96" data-aos="fade-up"></div>
                            <div className="pt-2 pl-3 pr-5 rounded-lg widths" data-aos="zoom-in-left">
                                <div className="a-box b-color-box"
                                >
                                    <span></span>
                                    <div className='p-5 a-content h-60'>
                                        <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 font-bold text-orange-400 border-b-2'><FaUserGraduate />EDUCATION</h1></div>
                                        <p>I am pursuing B.Tech in Computer Science and Engineering (ICBT) at Annamacharya University (NIAT), from 2025 to 2029, with a current CGPA of 8.9. I completed Intermediate at Sri Chaitanya Junior College with 97.5% (2023–2025) and Class 10 at Adarsha Vidyanikethan High School with 80.33% (2022–2023).</p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div>
                    <div className="flex justify-end w-3/5 mb-2 padding">
                        <h1 className="w-10 p-2 mt-3 font-bold text-center bg-white rounded-full num3" data-aos="zoom-in">3</h1>
                    </div>
                    <div className="flex pt-2">
                        <div className="w-1/2 p-3" data-aos="zoom-in-right">
                            <div className="ml-16 a-box c-color-box"
                            >
                                <span></span>
                                <div className='p-5 a-content h-60'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 text-purple-400 border-b-2'><GiPerpendicularRings />HOBBIES</h1></div>
                                    <p>
                                        I enjoy learning new technologies, solving programming problems, building AI-powered applications, participating in workshops and hackathons, and exploring practical ideas that can become useful software projects.</p>
                                </div>

                            </div>
                        </div>

                        <div className="a-border h-96" data-aos="fade-up">

                        </div>
                        <div className='flex justify-center w-1/2 text-white' data-aos="flip-right">
                            <img className=' w-96 h-72 moving-image' src={hobby} alt="" />
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-end w-3/5 mt-3 mb-2 padding">
                        <h1 className="w-10 p-2 text-center bg-white rounded-full num4" data-aos="zoom-in">4</h1>

                    </div>
                    <div className="">
                        <div className="flex justify-end ">
                            <div className='mr-52' data-aos="flip-left">
                                <img src={experience} className='w-80 moving-image' alt="" />
                            </div>
                            <div className="a-border h-96" data-aos="fade-up"></div>
                            <div className="pt-2 pl-3 pr-5 rounded-lg widths" data-aos="zoom-in-left">
                                <div className="a-box d-color-box"
                                >
                                    <span></span>
                                    <div className='p-5 a-content h-60'>
                                        <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 text-yellow-500 border-b-2'><FaUsersGear />EXPERIENCE</h1></div>
                                        <p>I am at the beginning of my professional journey and have been developing hands-on projects in AI and software development. My project experience includes PredictAI, AI Traffic Vision, AdvisorIQ, FindIt AI, and other applications. I have worked with Python, C++, JavaScript, HTML, CSS, FastAPI, APIs, databases, and AI tools. I am focused on growing into an AI and software engineer.</p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div className='block lg:hidden'>
                <div>
                    <div className='flex items-center mb-2'>
                        <div className=''>
                            <h1 className="w-10 p-2 text-center bg-white rounded-full num1 rounded-ful" data-aos="zoom-in">1</h1>
                            <div className='mt-5 ml-5 ' data-aos="fade-up">
                                <h1 className='w-0 border h-96'></h1>
                            </div>
                        </div>
                        <div className="p-2 mt-12" data-aos="flip-right">
                            <div className="a-box a-color-box"
                            >
                                <span></span>
                                <div className='w-full p-5 a-content'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 font-bold text-green-400 border-b-2'><FaHome></FaHome>HOME</h1></div>
                                    <p>I am Mahesh Thota from Rly Koduru, Tirupati district, Andhra Pradesh, India. I am a Computer Science and Engineering student who is interested in Artificial Intelligence, software development, and building technology that solves real-world problems.</p>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className='flex items-center mb-2'>
                        <div className=''>
                            <h1 className="w-10 p-2 text-center bg-white rounded-full num2 rounded-ful" data-aos="zoom-in">2</h1>
                            <div className='mt-5 ml-5 ' data-aos="fade-up">
                                <h1 className='w-0 border h-96'></h1>
                            </div>
                        </div>
                        <div className="p-2 mt-12" data-aos="flip-right">
                            <div className="a-box b-color-box"
                            >
                                <span></span>
                                <div className='w-full p-5 a-content'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 font-bold text-orange-400 border-b-2'><FaUserGraduate />EDUCATION</h1></div>
                                    <p>I am pursuing B.Tech in Computer Science and Engineering (ICBT) at Annamacharya University (NIAT), from 2025 to 2029, with a current CGPA of 8.9. I completed Intermediate at Sri Chaitanya Junior College with 97.5% (2023–2025) and Class 10 at Adarsha Vidyanikethan High School with 80.33% (2022–2023).</p>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className='flex mb-2'>
                        <div className=''>
                            <h1 className="w-10 p-2 text-center bg-white rounded-full num3" data-aos="zoom-in">3</h1>
                            <div className='mt-5 ml-5 ' data-aos="fade-up">
                                <h1 className='w-0 border h-80'></h1>
                            </div>
                        </div>
                        <div className="p-2 mt-12" data-aos="flip-right">
                            <div className="a-box c-color-box"
                            >
                                <span></span>
                                <div className='w-full p-5 a-content'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 text-purple-400 border-b-2'><GiPerpendicularRings />HOBBIES</h1></div>
                                    <p>
                                        I enjoy learning new technologies, solving programming problems, building AI-powered applications, participating in workshops and hackathons, and exploring practical ideas that can become useful software projects.</p>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className='flex mb-2'>
                        <div className=''>
                            <h1 className="w-10 p-2 text-center bg-white rounded-full num4" data-aos="zoom-in">4</h1>
                            <div className='mt-5 ml-5 ' data-aos="fade-up">
                                <h1 className='w-0 border h-80'></h1>
                            </div>
                        </div>
                        <div className="p-2 mt-12" data-aos="flip-right">
                            <div className="a-box d-color-box"
                            >
                                <span></span>
                                <div className='w-full p-5 a-content'>
                                    <div className='mb-2 text-3xl'><h1 className='flex items-center gap-2 text-yellow-500 border-b-2'><FaUsersGear />EXPERIENCE</h1></div>
                                    <p>I am at the beginning of my professional journey and have been developing hands-on projects in AI and software development. My project experience includes PredictAI, AI Traffic Vision, AdvisorIQ, FindIt AI, and other applications. I have worked with Python, C++, JavaScript, HTML, CSS, FastAPI, APIs, databases, and AI tools. I am focused on growing into an AI and software engineer.</p>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default About;