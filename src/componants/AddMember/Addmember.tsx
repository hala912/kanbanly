import { useState } from "react";
import { useAddNewMember } from "../../hooks/useBoard_members/useAddnewmember";
import { useGetBoardMembers } from "../../hooks/useBoard_members/useGetboard_members";
import type { OnlineUser } from "../../types/onlineUser";

export const AddMember = ({
  boardId,
  onlineMembers,
  onClose,
}: {
  boardId: number | undefined;
  onlineMembers: OnlineUser[];
  onClose: () => void;
}) => {
  const members = useGetBoardMembers(boardId);
  const [memberEmail, setMemberEmail] = useState("");
  const membermutation = useAddNewMember(boardId);

  const handleAddMember = () => {
    membermutation.mutate(memberEmail, {
      onSuccess: () => {
        setMemberEmail("");
      },
    });
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-[#1C1B1B] p-6 shadow-xl rounded border border-transparent hover:border-[#787776] shadow-lg transition-shadow duration-300"
        onClick={(e) => e.stopPropagation()} // clicks inside don't close it
      >
        <div className="flex flex-col items-start justify-between mb-2 text-neutral-100 p-2">
          <h2 className="text-lg font-medium">Add Members</h2>
          <p className="text-sm text-neutral-400">
            Add members to your board by entering their email addresses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={memberEmail}
            onChange={(e) => setMemberEmail(e.target.value)}
            placeholder="name@company.com"
            className="flex-1 p-2 border border-neutral-600 rounded text-neutral-100 bg-[#0A0A0A] placeholder-neutral-500"
          />
          <button
            type="button"
            className="bg-neutral-700 text-neutral-100 px-3 py-2 rounded hover:bg-neutral-600 transition-colors duration-300"
            onClick={handleAddMember}
          >
            + Add
          </button>
          <button
            type="button"
            className="bg-neutral-700 text-neutral-100 px-3 py-2 rounded hover:bg-neutral-600 transition-colors duration-300"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
        {membermutation.isError && (
          <p className="text-red-500 text-sm mt-2">
            Error adding member:{" "}
            {membermutation.error instanceof Error
              ? membermutation.error.message
              : "Unknown error"}
          </p>
        )}
        {membermutation.isSuccess && (
          <p className="text-green-500 text-sm mt-2">
            Member added successfully!
          </p>
        )}
        <div className="mt-6">
          <h3 className="text-xs uppercase tracking-wide text-neutral-400 mb-3">
            Current Members ({members.data?.length ?? 0})
          </h3>

          <div className="flex flex-col gap-1 max-h-60 overflow-y-auto pr-1">
            {members.data?.map((member) => {
              const isOnline = onlineMembers.some(
                (o) => o.username === member.email,
              );

              return (
                <div
                  key={member.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                 
                  <div className="relative shrink-0">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-9 h-9 rounded-full"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#1C1B1B] ${
                        isOnline ? "bg-green-500" : "bg-neutral-600"
                      }`}
                    />
                  </div>

                
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-sm text-neutral-100 truncate">
                      {member.name}
                    </span>
                    <span className="text-xs text-neutral-400 truncate">
                      {member.email}
                    </span>
                  </div>

                
                  <span className="text-xs text-neutral-300 bg-neutral-700 px-2 py-0.5 rounded-full capitalize">
                    {member.role}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
