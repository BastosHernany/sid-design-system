export interface TreeNode {
    id: string | number;
    label: string;
    children?: TreeNode[];
    isSelected?: boolean;
    isExpanded?: boolean;
    [key: string]: any; // Allow extra properties safely
}
