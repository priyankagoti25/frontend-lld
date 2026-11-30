import React, { useEffect, useRef } from "react";
import deleteIcon from "../../../assets/delete-icon.png";

export interface NodeProp {
  id: string;
  name: string;
  isFolder: boolean;
  children?: NodeProp[] | [];
}
export interface IsExpandedType {
  [key: string]: boolean;
}
interface ListProps {
  list: NodeProp[];
  addNodeToList: () => void;
  isExpanded: IsExpandedType;
  toggleFolder: (node: NodeProp) => void;
  isClicked: boolean;
  selectedNode: NodeProp | null;
  setSelectedNode: (node: NodeProp) => void;
  name: string;
  setName: (name: string) => void;
  deleteNode: (nodeId: string) => void;
}

const List = ({
  list,
  isExpanded,
  isClicked,
  selectedNode,
  name,
  setName,
  setSelectedNode,
  addNodeToList,
  toggleFolder,
  deleteNode,
}: ListProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      addNodeToList();
    }
  };

  useEffect(() => {
    if (selectedNode && isClicked) {
      inputRef?.current?.focus();
    }
  }, [isClicked, selectedNode, inputRef]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setName(value);
  };

  return (
    <div className="flex flex-col">
      {list.map((node, index) => (
        <div key={node.id} className="pl-6 mt-1">
          <p
            role={node.isFolder ? "button" : undefined}
            tabIndex={node.isFolder ? index : undefined}
            className={`px-2 py-1 flex items-center gap-2 ${node.isFolder ? "bg-amber-500 rounded-md cursor-pointer" : "flex items-center gap-1"} `}
            onClick={() => {
              toggleFolder(node);
              setSelectedNode(node);
            }}
          >
            {node.isFolder && (
              <span className="text-xl">
                {isExpanded?.[`${node.name}_${node.id}`] ? "-" : "+"}
              </span>
            )}
            {!node.isFolder && <span className="text-xl">&bull;</span>}{" "}
            <span>{node.name}</span>
            <span>
              <button
                type="button"
                className="flex items-center justify-center cursor-pointer"
                onClick={(event) => {
                  event.stopPropagation();
                  deleteNode(node.id);
                }}
              >
                <img src={deleteIcon} className="w-4 h-4 block" />
              </button>
            </span>
          </p>

          {isClicked && selectedNode?.id === node.id && (
            <input
              ref={inputRef}
              type="text"
              name={name}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="w-full rounded-md mt-1 px-2 py-2 ring-1 ring-gray-900 focus:ring-2"
            />
          )}
          {node?.children && isExpanded?.[`${node.name}_${node.id}`] && (
            <List
              list={node.children}
              isExpanded={isExpanded}
              addNodeToList={addNodeToList}
              toggleFolder={toggleFolder}
              isClicked={isClicked}
              selectedNode={selectedNode}
              setSelectedNode={setSelectedNode}
              name={name}
              setName={setName}
              deleteNode={deleteNode}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default List;
