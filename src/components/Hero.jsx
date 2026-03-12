import "boxicons/css/boxicons.min.css";
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[clac(90vh-6rem)]">

        <div className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[60%] lg:mt-0">
            {/* Tag box-with gradient border */}
            <div className="relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#6565] to-[#e99b63] shadow-[0_0_15px_rgb(255,255,255,0.4)] rounded-full">
                <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1">
                    <i class='bx bx-diamond' ></i>
                    Introducing
                </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wider my-8">
                <span className="text-red-500">Hi</span> , I am
                <br />
                <marquee>PRATHAM KISHOR GUPTA</marquee>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg tracking-wider text-grey-400 max-w-[25rem] lg:max-w-[30rem]">
                The Best Way to reach optimal Developer is that learn Development Skills by making Projects and make changes time to time .
            </p>
           
            {/* Buttons */}
            <div className="flex gap-4 mt-12">
                <a className='border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold  tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] ' href="#">
                    Documentation <i class='bx bx-link-alt' ></i>
                </a>

                <a className='border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full sm:text-lg text-sm font-semibold  tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-grey-300 text-green-500 hover:text-white' href="#">
                    GetStarted <i class='bx bx-link-alt' ></i>
                </a>
            </div>

        </div>


        {/* 3D Animation Robot */}
        <Spline className="absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:lfet-[-2%] h-full" scene="https://prod.spline.design/5bL0r0GAn5H4sKDn/scene.splinecode" />

    </main>
  )
}

export default Hero