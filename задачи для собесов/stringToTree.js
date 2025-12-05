const getTreeTextFromString = (inStr) => {
    const getTreeStack = (str) => {
        const rootNode = { value: 'root', children: [] }
        const treeStack = [rootNode];
        let currentNode = rootNode;
        let nodeName = 'root';
        let currentParent = null;

        for (const char of str) {
            if (char === '(') {
                treeStack.push(currentNode);

                currentParent = currentNode;
                nodeName = '';
            } else if (char === ')') {
                if (nodeName) {
                    currentNode = {
                        value: nodeName,
                        children: [],
                    }
                    currentParent.children.push(currentNode);
                    nodeName = '';
                }
                // переходим на уровень вверх
                currentNode = treeStack.pop(); 
                currentParent = treeStack[treeStack.length-1];
            } else if (char === ' ') {
                if (nodeName) {
                    // если есть имя узла добавляем узел ребенок в текущую ветку
                    currentNode = {
                        value: nodeName,
                        children: [],
                    }
                    currentParent.children.push(currentNode);
                    nodeName = '';
                }
            } else {
                // собираем имя узла
                nodeName += char;
            }
        }

        if (nodeName) {
            currentNode.children.push({ value: nodeName, children: [] });
        }

        return currentNode.children[0];
    };

    const getTreeTextFromStack = (node, prefix = '', isLast = true, maxValLength=1, parrentNodeString='') => {
        let maxValueLength = 1;
        node.children.forEach(({value}) => {
            if (value.length>maxValueLength) maxValueLength=value.length
        })

        const suffixAddition = '-'.repeat(maxValLength-node.value.length+1);
        const childrenSuffix = node.children.length > 0 ? 
            suffixAddition + '--+' : 
            '';
        
        const prefixAdditionLentgth = parrentNodeString.length-4-node.value.length    
        const prefixAddition = ' '.repeat(prefixAdditionLentgth < 0 ?
            0:
            prefixAdditionLentgth);
        let result =  prefix + prefixAddition + node.value + childrenSuffix + '\n'; 
            
        const childrenCount = node.children.length;
           
        node.children.forEach((child, index) => {
            const newPrefix =
            prefix + (isLast ? '    ' : '│   ');
            const isLastChild = index === childrenCount - 1;
            
            const parrentNodeString = node.value + childrenSuffix;
            result += getTreeTextFromStack(child, newPrefix, isLastChild, maxValueLength, parrentNodeString);
        });
        return result;
    };

    try {
        const tree = getTreeStack(inStr);
        
        return getTreeTextFromStack(tree, '', true);
    } catch (error) {
        return 'Ошибка';
    }
};

console.log(getTreeTextFromString('(1 (2 (4 5 66 (7) 108 (9)) 3))'));
