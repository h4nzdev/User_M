import React from "react";

const DashboardRecentAccount = ({ users, getSocialIcon }) => {
  return (
    <div className="space-y-4">
      {users.length == 0 ? (
        <div>No accounts available</div>
      ) : (
        <>
          {users.map((user) => (
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getSocialIcon(user.social)}
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">12.5K</p>
                <p className="text-sm text-gray-500">followers</p>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default DashboardRecentAccount;
