
import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

const StatCard: React.FC<{ title: string; value: string; change?: string }> = ({ title, value, change }) => (
    <div className="bg-gray-light p-4 rounded-lg">
        <div className="flex items-center justify-between">
            <p className="text-sm text-gray-text">{title}</p>
            {change && <span className={`text-xs font-semibold ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</span>}
        </div>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
);


const AdminPanel: React.FC = () => {
    // Mock data for the admin panel
    const systemStatus = "All systems operational";
    const nodeCount = 128;
    const dailyTransactions = "14,832";
    const gasPrice = "21.5 Gwei";
    const contractAddress = "0x4a7b...8f2d";
    
    return (
        <div className="space-y-6">
            <Card title="System Overview">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard title="Total Transactions" value="2,129,481" change="+1.2%" />
                    <StatCard title="Active Nodes" value={String(nodeCount)} />
                    <StatCard title="Avg. Gas Price" value={gasPrice} change="-3.1%" />
                    <StatCard title="Data Stored (IPFS)" value="1.2 TB" />
                </div>
            </Card>

            <Card title="System Controls & Monitoring">
                <div className="space-y-4">
                     <div className="flex items-center justify-between p-4 bg-gray-light rounded-lg">
                        <div>
                            <p className="font-semibold text-white">System Health</p>
                            <p className="text-sm text-gray-text">{systemStatus}</p>
                        </div>
                        <span className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-300 rounded-full">Nominal</span>
                    </div>

                     <div className="flex items-center justify-between p-4 bg-gray-light rounded-lg">
                        <div>
                            <p className="font-semibold text-white">Smart Contract Status</p>
                            <p className="text-sm text-gray-text font-mono">{contractAddress}</p>
                        </div>
                        <Button variant="outline" size="sm">Manage Contract</Button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                         <Button variant="secondary" className="w-full">Pause System (Emergency)</Button>
                         <Button className="w-full">Deploy Update</Button>
                    </div>
                </div>
            </Card>

            <Card title="Role-Based Access Control">
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-light">
                        <thead className="bg-gray-light/50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-text uppercase tracking-wider">User/Address</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-text uppercase tracking-wider">Role</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-text uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-gray-medium divide-y divide-gray-light">
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-white">0xAdmin...a4b1</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-text">Super Admin</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <a href="#" className="text-brand-secondary hover:text-brand-secondary/80">Edit</a>
                                </td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-white">0xAuditor...c7e3</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-text">Auditor</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <a href="#" className="text-brand-secondary hover:text-brand-secondary/80">Edit</a>
                                </td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-white">0xUserMgmt...9f0a</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-text">User Manager</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <a href="#" className="text-brand-secondary hover:text-brand-secondary/80">Edit</a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                 </div>
            </Card>
        </div>
    );
};

export default AdminPanel;
