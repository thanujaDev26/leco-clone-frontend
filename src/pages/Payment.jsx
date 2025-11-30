import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
            <Card className="max-w-md w-full text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                    Payment Dashboard
                </h2>
                <p className="text-gray-600 mb-6">
                    This is a dummy payment page as requested.
                </p>
                <Button onClick={() => navigate('/')}>
                    Go Back Home
                </Button>
            </Card>
        </div>
    );
};

export default Payment;
