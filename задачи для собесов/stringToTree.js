export const getTreeTextFromString = (inStr) => {
    const getTreeStack = (str) => {
        const treeStack = [];
        let currentNode = { value: '', children: [] };
        let nodeName = '';

        for (const char of str) {
            if (char === '(') {
                // создаем новую ветку
                if (nodeName) {
                    currentNode.value = nodeName;
                    currentNode.children.push({
                        value: nodeName,
                        children: [],
                    });
                    nodeName = '';
                }
                treeStack.push(currentNode);
                const newNode = { value: '', children: [] };
                currentNode.children.push(newNode);
                currentNode = newNode;
            } else if (char === ')') {
                if (nodeName) {
                    // если есть имя узла добавляем узел ребенок в текущую ветку
                    currentNode.children.push({
                        value: nodeName,
                        children: [],
                    });
                    nodeName = '';
                }
                currentNode = treeStack.pop(); // переходим на уровень вверх
            } else if (char === ' ') {
                if (nodeName) {
                    // если есть имя узла добавляем узел ребенок в текущую ветку
                    currentNode.children.push({
                        value: nodeName,
                        children: [],
                    });
                    nodeName = '';
                }
            } else {
                nodeName += char;
            }
        }

        if (nodeName) {
            currentNode.children.push({ value: nodeName, children: [] });
        }

        return currentNode.children[0];
    };

    let prefixAddition = 0;

    const getTreeTextFromStack = (node, prefix = '', isLast = true) => {
        const childrenSuffix = node.children.length > 0 ? '---+' : '';

        const nextString = node.value !== '' ? '\n' : '';
        let result = `${nextString + prefix + node.value}`;
        if (node.value === '') {
            result = childrenSuffix;
        }
        const childrenCount = node.children.length;

        const prefixAdditionStr = 'd'.repeat(prefixAddition);

        prefixAddition =
            +node.value.length > 0
                ? prefixAddition + node.value.length - 1
                : prefixAddition;

        node.children.forEach((child, index) => {
            const newPrefix =
                prefix + prefixAdditionStr + (isLast ? '    ' : '│   ');
            const isLastChild = index === childrenCount - 1;

            result += getTreeTextFromStack(child, newPrefix, isLastChild);
        });
        return result;
    };

    try {
        const tree = getTreeStack(inStr);
        return getTreeTextFromStack(tree, '', true).slice(5);
    } catch (error) {
        return 'Ошибка';
    }
};
