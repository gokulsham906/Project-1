import React from 'react';

const tableHeading=[
  { colname:"Avatar" },
  { colname:"name" },
  { colname:"status" },
];

const tableData=[
  {
    avatar:"data:image/png;base64,...",
    name:"alice",
    status:"active",
  },
  {
    avatar:"data:image/png;base64,...",
    name:"bob",
    status:"inactive",
  },
];

const Tablesection = () => {
  return(
    <div className="container mx-auto p-6">
      <h2 className=" font-bold mb-4 text-2xl">User data</h2>
      <table className=" min-w-full border border-collapse">
        <thead>
          <tr>
            {tableHeading.map((heading)=>(
              <th key={heading.colname} className=" bg-gray-300 border border-gray-300 px-4 py-2">
                {heading.icon} {heading.colname}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.map((user,index)=>(
            <tr key={index}>
              <td className="border border-gray-300 px-4 py-2">
                <img width={50} height={50} src={user.avatar} alt="user Avatar" />
              </td>
              <td className="border border-gray-300 px-4 py-2">{user.name}</td>
              <td className={`border border-gray-300 px-4 py-2 ${user.status=="active"?`text-green-600`:`text-red-600`}`}>{user.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tablesection;
