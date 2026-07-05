import React from 'react';
import { AiFillCarryOut } from 'react-icons/ai';
import { FaCalendarAlt, FaHeadphonesAlt, FaPhoneAlt } from "react-icons/fa";
import { IoIosCall } from 'react-icons/io';
import { MdAssignment } from 'react-icons/md';
import { SiGoogleadmob } from 'react-icons/si';
import img from '/Telemarketing-Sales.webp'
const Telemarketing = () => {
    const services = [
        {
            id: 1,
            icon: <FaPhoneAlt />,
            title: "Outbound Telemarketing",
            description:
                "Our expert team builds connections through personalized calls that engage customers and boost sales effectively."
        },
        {
            id: 2,
            icon: <FaHeadphonesAlt />,
            title: "Inbound Telemarketing",
            description:
                "We handle incoming calls with care and efficiency, ensuring quick responses and high customer satisfaction."
        },
        {
            id: 3,
            icon: <FaCalendarAlt />,
            title: "Telemarketing & Sales",
            description:
                "We coordinate client meetings with precision, ensuring smooth communication and increased business conversions."
        },
        {
            id: 4,
            icon: <MdAssignment />,
            title: "Lead Connection",
            description:
                "Our agents instantly connect qualified leads with your sales team, speeding up conversions and boosting efficiency."
        },
        {
            id: 5,
            icon: <SiGoogleadmob />,
            title: "B2B Lead Generation",
            description:
                "We deliver high-quality business leads using strategic outreach to drive measurable growth and better ROI."
        },
        {
            id: 6,
            icon: <AiFillCarryOut />,
            title: "Sales Qualified Leads",
            description:
                "We ensure every lead meets your criteria, delivering ready-to-convert prospects for faster deal closures."
        }
    ];

    return (
        <div>
            <div className="text-white">
                <div className="relative md:h-[60vh] flex flex-col justify-center items-center py-30 md:py-0">
                    <div 
                    style={{ backgroundImage: `url(${img})` }}
                    className={`absolute inset-0 bg-no-repeat bg-center bg-cover`}></div>
                    <div className="absolute inset-0 bg-BlueDark/65"></div>
                    <div className="relative  flex justify-center items-center flex-col">
                        <h1 className="text-white mt-10 mb-4 relative text-center font-urbanist normal-case text-3xl md:text-4xl lg:text-6xl font-bold">

                            Telemarketing & Leads Generation Team

                        </h1>
                        <p className="text-white mt-4 max-w-5xl text-center px-4 text-base lg:text-lg">
                            Telemarketing directly markets goods or services to potential customers via telephone or the Internet. Four common kinds of telemarketing include outbound, inbound, lead generation, and sales calls.
                        </p>
                    </div>
                    
                </div>
            </div>
            <div className='my-[5vw]'>

                <h1 className='text-5xl text-center font-medium  leading-16'>Telemarketing & Leads Generation <br></br> Solution</h1>
                <div className='grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-3 lg:px-[4vw] xl:px-[8vw] 2xl:px-[18vw]  mt-10'>
                    {services.map(service => <div className='p-5 hover:shadow-xl duration-300 border-gray-400 rounded-2xl border-[1px] space-y-5 xl:w-96'>
                        <div className='w-full flex justify-center text-blue-700'><h2 className=' text-5xl'>{service.icon}</h2></div>
                        <h2 className='text-2xl font-medium text-center'>{service.title}</h2>
                        <p className='text-center'>{service.description}</p>
                    </div>)}

                </div>
            </div>
            <div className='my-[8vw]'>

                <h1 className='text-5xl text-center font-medium  leading-16 text-gray-700'>Industries We Specialize</h1>
                <div className='grid  grid-cols-1 md:grid-cols-2   px-3 lg:px-[4vw] xl:px-[8vw] 2xl:px-[12vw] 3xl:px-[18vw] mt-15'>
                    <div className='bg-gray-300 p-15'>
                        <img src="us.png" alt="Schedule Solution providing professional lead generation and business support services across the USA." className='' />
                    </div>
                    <div className='flex justify-center p-13 flex-col gap-5 bg-SkyBlueLight'>
                        <h2 className='text-3xl font-medium'>Specialization in US Market</h2>
                        <ul className="space-y-2 list-disc pl-5">
                            <li>Lead Generation</li>
                            <li>Business Support</li>
                            <li>Client Growth</li>
                            <li>Final Expense Leads</li>
                            <li>Real Estate Leads</li>
                        </ul>
                    </div>

                </div>
                <div className='grid  grid-cols-1 md:grid-cols-2 gri  px-3 lg:px-[4vw] xl:px-[8vw] 2xl:px-[12vw] 3xl:px-[18vw] '>
                    <div className='bg-gray-300 p-15 flex order-2  justify-center'>
                        <img src="canada.png" alt="Schedule Solution offering tailored lead generation and client growth solutions for businesses in Canada." className='lg:w-100 lg:h-80' />
                    </div>
                    <div className='flex justify-center p-13 flex-col gap-5 bg-SkyBlueLight'>
                        <h2 className='text-3xl font-medium'>Specialization in Canada Market</h2>
                        <ul className="space-y-2 list-disc pl-5">
                            <li>Market Expansion</li>
                            <li>Business Support</li>
                            <li>Customer Success</li>
                            <li>Final Expense Leads</li>
                            <li>Revenue Boost</li>
                        </ul>
                    </div>

                </div>
            </div>
            <div className="text-white">
                <div className="relative  flex flex-col justify-center items-center py-30 md:py-15">
                    <div className="absolute inset-0 bg-[url('/telimarketing.webp')]  bg-no-repeat bg-center bg-cover"></div>
                    <div className="absolute inset-0 bg-BlueDark/65"></div>
                    <div className="relative  flex justify-center items-center flex-col space-y-3">
                        <h1 className="text-white mt-10 mb-4 relative text-center font-urbanist normal-case text-3xl md:text-4xl lg:text-6xl font-bold">

                             Open To Business Collaboration

                        </h1>
                        <p className="text-gray-100 mt-7 max-w-5xl text-center px-4 text-base lg:text-xl">
                            Let’s talk!
                        </p>
                        <div className='flex justify-center b text-3xl items-center gap-1'>
                            <IoIosCall className=''/>
                            <p className="text-white  max-w-5xl text-center ">
                                +8801700649963
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Telemarketing;