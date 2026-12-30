# Queue initialisation
queue = [None for index in range(0, 10)]
frontPointer = 0
rearPointer = -1
queueFull = 10
queueLength = 0


def print_queue():
    print("Current queue:", queue)
    print(f"Front pointer: {frontPointer}, Rear pointer: {rearPointer}, Queue length: {queueLength}\n")


def enQueue(item):
    global queueLength, rearPointer
    if queueLength < queueFull:
        if rearPointer < len(queue) - 1:
            rearPointer = rearPointer + 1
        else:
            rearPointer = 0
        queue[rearPointer] = item
        queueLength = queueLength + 1
        print(f"Enqueued: {item}")
        print_queue()
    else:
        print("Queue is full, cannot enqueue")


def deQueue():
    global queueLength, frontPointer
    if queueLength == 0:
        print("Queue is empty, cannot dequeue")
        return None
    else:
        item = queue[frontPointer]
        if frontPointer == len(queue) - 1:
            frontPointer = 0
        else:
            frontPointer = frontPointer + 1
        queueLength = queueLength - 1
        print(f"Dequeued: {item}")
        print_queue()
        return item


# Example usage
enQueue(10)
enQueue(20)
enQueue(30)
deQueue()
enQueue(40)
deQueue()
deQueue()
deQueue()
deQueue()  # Attempt to dequeue from an empty queue
