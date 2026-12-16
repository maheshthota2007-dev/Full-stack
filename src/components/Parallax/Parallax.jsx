/* eslint-disable react/no-unescaped-entities */
import './Parallax.css'
import 'aos/dist/aos.css';
import img from '../../assets/profile/mahesh-profile.webp'
import { TypeAnimation } from 'react-type-animation';
const Parallax = () => {

    return (
        <div>
            <section className=' relative bg-[url("https://images.pexels.com/photos/614117/pexels-photo-614117.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")] bg-fixed bg-cover bg-no-repeat bg-center h-screen md:h-[520px] duration-300 flex justify-center lg:flex-none'>
                <div className="absolute inset-0 bg-black bg-opacity-80"></div>
                <div className='absolute text-white duration-300 lg:pl-40 top-10 md:transform md:-translate-x-1/2 md:-translate-y-1/2'>
                    <div className="relative items-center hidden w-full px-3 lg:flex justify-evenly name lg:blcok">
                        <div className='w-1/2'>
                            <h1 className='text-2xl'><TypeAnimation
                                sequence={[
                                    'Hello, I am Mahesh Thota',
                                    1500,
                                    '',
                                    1000
                                ]}
                                speed={50}
                                style={{ fontSize: '' }}
                                wrapper="span"
                                repeat={Infinity}
                            /></h1>
                            <h2 className='font-extrabold cursor-pointer lg:text-3xl h2'><span>A</span> CSE Student<span> | AI & Software Developer</span></h2>
                            <p className='mt-10'>
                                I am a Computer Science and Engineering student at Annamacharya University (NIAT), passionate about Artificial Intelligence and software development. I enjoy building practical applications, exploring new technologies, and turning ideas into useful solutions. I am continuously learning and improving through hands-on projects.</p>
                        </div>
                        <div className='rounded-full'>
                            <img src={img} className='border-2 rounded-full w-72 h-72 object-cover object-top' alt="Mahesh Thota" />
                        </div>
                    </div>
                    <div className=' lg:hidden'>
                        <div className='text-center'>
                            <h1 className='flex justify-center text-2xl'><TypeAnimation
                                sequence={[
                                    'Hello, I am Mahesh Thota',
                                    1500,
                                    '',
                                    1000
                                ]}
                                speed={50}
                                style={{ fontSize: '' }}
                                wrapper="span"
                                repeat={Infinity}
                            /></h1>
                            <h2 className='mt-5 text-lg font-extrabold cursor-pointer h2'><span>A</span> CSE Student<span> | AI & Software Developer</span></h2>
                            <div className='rounded-full mt-14'>
                                <img src={img} className='border-2 rounded-full w-72 h-72 object-cover object-top small-pic' alt="Mahesh Thota" />
                            </div>
                            <p className='mt-2 w-72'>
                                I am a Computer Science and Engineering student at Annamacharya University (NIAT), passionate about Artificial Intelligence and software development. I enjoy building practical applications, exploring new technologies, and turning ideas into useful solutions. I am continuously learning and improving through hands-on projects.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Parallax;