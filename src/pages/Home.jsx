import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Spinner from '../components/Spinner';
import { checkBalance } from '../services/api';

const Home = () => {
    const [lecoNumber, setLecoNumber] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [accountData, setAccountData] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setAccountData(null);

        try {
            const data = await checkBalance(lecoNumber, name);
            if (data.status === 'success' && data.data?.data?.responseStatusDesc) {
                setAccountData(data.data.data.responseStatusDesc);
            } else {
                setError(data.data?.message || 'Failed to fetch account details');
            }
            console.log(data);
        } catch (err) {
            setError('Failed to fetch account details. Please check your inputs and try again.');
        } finally {
            setLoading(false);
        }
    };


    const handlePayNow = () => {
        navigate('/payment');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Leco Payment Dashboard
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Check your electricity bill balance
                    </p>
                </div>

                <Card>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <Input
                            label="LECO Number"
                            value={lecoNumber}
                            onChange={(e) => setLecoNumber(e.target.value)}
                            placeholder="Enter LECO Number"
                            required
                        />
                        <Input
                            label="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter Name"
                            required
                        />
                        <div>
                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? 'Checking...' : 'Check Balance'}
                            </Button>
                        </div>
                    </form>
                </Card>

                {loading && <Spinner />}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                {accountData && (
                    <Card className="animate-fade-in-up">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 border-b pb-2">
                            Account Details
                        </h3>
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Account No</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.ACCOUNT_NO}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Name</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.NAME}</dd>
                            </div>
                            <div className="sm:col-span-2">
                                <dt className="text-sm font-medium text-gray-500">Address</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.ADDRESS}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Service Type</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.SERVICE_TYPE}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Status</dt>
                                <dd className="mt-1 text-sm text-gray-900">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${accountData.ACCOUNT_STATUS === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {accountData.ACCOUNT_STATUS}
                                    </span>
                                </dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Connection Status</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.CONNECTION_STATUS}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Branch / CSC</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.BRANCH}, {accountData.CSC}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Tariff</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.TARIFF_DESCRIPTION}</dd>
                            </div>
                            <div className="sm:col-span-1">
                                <dt className="text-sm font-medium text-gray-500">Progress Status</dt>
                                <dd className="mt-1 text-sm text-gray-900">{accountData.PROGRESS_STATUS}</dd>
                            </div>
                            <div className="sm:col-span-2 border-t pt-4 mt-2">
                                <dt className="text-sm font-medium text-gray-500">Account Balance</dt>
                                <dd className="mt-1 text-2xl font-bold text-blue-600">Rs. {accountData.ACC_BALANCE}</dd>
                            </div>
                        </dl>
                        <div className="mt-6">
                            <Button onClick={handlePayNow} className="w-full bg-green-600 hover:bg-green-700">
                                Pay Now
                            </Button>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default Home;
