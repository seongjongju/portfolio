import React from 'react';

const Subject = ({subject, ref}) => {
    return (
        <h3 
            className='subject'
            ref={ref}
        >
            {subject}
            <div className='subject__ball'></div>
        </h3>
    );
};

export default Subject;