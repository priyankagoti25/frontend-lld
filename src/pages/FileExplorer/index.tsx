import React, { useMemo, useState } from "react";
import rootData from "./rootFolder.json";
import List from "./components/List";
import type { NodeProp, IsExpandedType } from "./components/List";
import addFileIcon from "../../assets/add-file.png";
import addFolderIcon from "../../assets/add-folder.jpg";

function FileExplorer() {
  const [list, setList] = useState<NodeProp[]>(rootData);
  const [isFolder, setIsFolder] = useState(false);
  const [isExpanded, setIsExpanded] = useState<IsExpandedType>({});
  const [isClicked, setIsClicked] = useState(false);
  const [selectedNode, setSelectedNode] = useState<NodeProp | null>(null);
  const [name, setName] = useState("");
  const toggleFolder = (node: NodeProp) => {
    setIsExpanded((prev) => ({
      ...prev,
      [`${node.name}_${node.id}`]: !prev[`${node.name}_${node.id}`],
    }));
    setIsClicked(false);
  };
  const toggleOnFileFolderButtonClick = () => {
    if (selectedNode) {
      setIsExpanded((prev) => ({
        ...prev,
        [`${selectedNode?.name}_${selectedNode?.id}`]: true,
      }));
    }
  };
  const addNodeToList = () => {
    if (!name.trim()) return;
    const newNode = {
      id: Date.now().toString(),
      name: name,
      isFolder: isFolder,
      ...(isFolder && { children: [] }),
    };
    const updateList = (listNode: NodeProp[]): NodeProp[] => {
      return listNode.map((node) => {
        if (node.id === selectedNode?.id) {
          return {
            ...node,
            children: [...(node?.children ? node.children : []), newNode],
          };
        } else {
          return {
            ...node,
            children: node?.children ? updateList(node?.children) : [],
          };
        }
      });
    };
    setList((prev) => updateList(prev));
    setIsClicked(false);
  };

  const deleteNode = (deletingId: string) => {
    console.log("deletingid--", deletingId);
    const updateList = (listNode: NodeProp[]): NodeProp[] => {
      return listNode
        .filter((node) => node.id !== deletingId)
        .map((node) => {
          return {
            ...node,
            children: node?.children ? updateList(node?.children) : [],
          };
        });
    };

    setList((prev) => updateList(prev));
  };

  const sortedList = useMemo(() => {
    const sortedNodes = (nodes: NodeProp[]): NodeProp[] => {
      return nodes
        .map((node) => {
          return {
            ...node,
            children: node?.children ? sortedNodes(node.children) : [],
          };
        })
        .sort((a, b) => Number(b.isFolder) - Number(a.isFolder));
    };
    return sortedNodes(list);
  }, [list]);

  return (
    <div className="flex flex-col gap-2 max-w-md">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex items-center justify-center cursor-pointer"
          onClick={() => {
            setIsFolder(false);
            setIsClicked(true);
            toggleOnFileFolderButtonClick();
          }}
        >
          <img src={addFileIcon} className="w-8 h-8 block" />
        </button>
        <button
          type="button"
          className="flex items-center justify-center cursor-pointer"
          onClick={() => {
            setIsFolder(true);
            setIsClicked(true);
            toggleOnFileFolderButtonClick();
          }}
        >
          <img src={addFolderIcon} className="w-8 h-8 block" />
        </button>
      </div>
      <List
        list={sortedList}
        addNodeToList={addNodeToList}
        isExpanded={isExpanded}
        toggleFolder={toggleFolder}
        isClicked={isClicked}
        selectedNode={selectedNode}
        setSelectedNode={setSelectedNode}
        name={name}
        setName={setName}
        deleteNode={deleteNode}
      />
    </div>
  );
}

export default FileExplorer;
