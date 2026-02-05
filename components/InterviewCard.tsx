import React from 'react'
import dayjs from 'dayjs';
import Image from 'next/image';
import { getRandomInterviewCover } from '@/prepwise_public/utils';
const InterviewCard = ({ interviewId, userId, role, type, techstack, createdAt }: InterviewCardProps) => {
    const feedback = null as Feedback | null;
    const normalizedType = /mix/gi.test(type) ? 'Mixed' : type;
    const formattedDate = dayjs(feedback?.createdAt || createdAt || Date.now()).format('MMM D, YYYY');
    return (

    <div className='card-border w-[360px] mx-sm:w-full min-h-96'>
        <div className='card-interview'>
            <div>
                <div className='absolute top-0 right-0 w-fit px-4 py-2 rounded-bg-lg bg-light-600'>
                    <p className='badge-text'>{normalizedType}</p>
                </div>
                <Image src={getRandomInterviewCover()} alt='interview cover' width={90} height={90} className='rounded-full object-fit size-[90px]'/>
                <h3 className='mt-5 capitalize'>
                    {role} Interview
                </h3>
                <div className='fle flex-row gap-5 mt-3'>
                    <div className='flex flex-row gap-2'>
                        <Image src='/calender.svg' alt='calendar' width={22} height={22}/>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default InterviewCard