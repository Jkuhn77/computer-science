# Linked list data and pointers
myLinkedList = [27, 19, 36, 42, 16, None, None, None, None, None, None, None]
myLinkedListPointers = [-1, 0, 1, 2, 3, 6, 7, 8, 9, 10, 11, -1]
startPointer = 4
nullPointer = -1
heapStartPointer = 5


def find(itemSearch):
    found = False
    itemPointer = startPointer
    while itemPointer != nullPointer and not found:
        if myLinkedList[itemPointer] == itemSearch:
            found = True
        else:
            itemPointer = myLinkedListPointers[itemPointer]
    return itemPointer if found else -1


def insert(itemAdd):
    global startPointer, heapStartPointer
    if heapStartPointer == nullPointer:
        print("Linked List full, cannot insert")
    else:
        tempPointer = startPointer
        startPointer = heapStartPointer
        heapStartPointer = myLinkedListPointers[heapStartPointer]
        myLinkedList[startPointer] = itemAdd
        myLinkedListPointers[startPointer] = tempPointer
        print(f"Inserted {itemAdd} into the linked list.")
        print_linked_list()


def delete(itemDelete):
    global startPointer, heapStartPointer
    if startPointer == nullPointer:
        print("Linked List empty, nothing to delete.")
        return

    index = startPointer
    oldindex = nullPointer
    # Check the null pointer before accessing the array.
    while index != nullPointer and myLinkedList[index] != itemDelete:
        oldindex = index
        index = myLinkedListPointers[index]

    if index == nullPointer:
        print(f"Item {itemDelete} not found.")
    else:
        print(f"Deleting {itemDelete} from the list.")
        myLinkedList[index] = None
        tempPointer = myLinkedListPointers[index]
        myLinkedListPointers[index] = heapStartPointer
        heapStartPointer = index
        if oldindex == nullPointer:
            startPointer = tempPointer
        else:
            myLinkedListPointers[oldindex] = tempPointer
        print_linked_list()


def print_linked_list():
    currentPointer = startPointer
    print("Linked list values:", end=" ")
    while currentPointer != nullPointer:
        print(myLinkedList[currentPointer], end=" -> ")
        currentPointer = myLinkedListPointers[currentPointer]
    print("None")


# Example usage
item = int(input("Please enter the item to be found: "))
result = find(item)
if result != -1:
    print(f"Item {item} found at index {result}")
else:
    print("Item not found")

insert(55)
insert(78)
insert(90)
delete(36)
delete(55)
delete(100)
