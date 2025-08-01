import React from 'react';

const Banner = () => {
    return (
        <div className="px-10 md:px-20 lg:px-36"> {/* Overall horizontal spacing */}
            <div className="relative w-full h-screen rounded-3xl overflow-hidden">

                {/* Image */}
                <img
                    src="https://i.ibb.co/ynrLKCdY/banner-img-1.png"
                    alt="Banner"
                    className="absolute top-0 left-0 w-full h-full object-cover z-0"
                />

                {/* Overlay */}
                <div className="absolute top-0 left-0 w-full h-full  bg-opacity-50 z-10" />

                {/* Text Content */}
                <div className="relative z-20 flex flex-col justify-center items-center h-full text-center px-4 md:px-8">
                    <h1 className="text-2xl md:text-4xl lg:text-5xl text-white font-bold mb-4 leading-snug">
                        It avoids subjective claims or <br />
                        exaggeration that might raise red <br />
                        flags legally
                    </h1>
                    <p className="text-sm md:text-lg text-white max-w-3xl">
                        Our platform connects you with verified, experienced lawyers across a range of legal specialties — all at your convenience. Whether it's a routine legal matter or an urgent issue, book consultations in minutes and receive trusted legal guidance you can rely on.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Banner;
