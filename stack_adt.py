# Stack initialisation
stack = [None for index in range(0, 10)]
basePointer = 0
topPointer = -1
stackFull = len(stack)


def push(item):
    global topPointer
    if topPointer < stackFull - 1:
        topPointer = topPointer + 1
        stack[topPointer] = item
        print(f"Pushed item: {item}")
    else:
        print("Stack is full, cannot push")


def pop():
    global topPointer
    if topPointer == basePointer - 1:
        print("Stack is empty, cannot pop")
        return None
    else:
        item = stack[topPointer]
        topPointer = topPointer - 1
        return item


# Test pushing items
push(5)
print(stack)
push(10)
print(stack)
push(15)
print(stack)

# Test popping an item
poppedItem = pop()
if poppedItem is not None:
    print(f"Popped item: {poppedItem}")
print(stack)

# Fill the stack to test its capacity
for number in range(1, 9):
    push(number)
print(stack)

# Test pushing onto a full stack
push(99)
print(stack)

# Empty the stack
while topPointer >= basePointer:
    poppedItem = pop()
    print(f"Popped item: {poppedItem}")
print(stack)

# Test popping from an empty stack
poppedItem = pop()
print(stack)
