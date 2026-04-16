/* 
    The 4 famous OOP pillars
    You will hear these a lot:
    1. Encapsulation
    Keep data and behavior together, and protect internal state.
    2. Inheritance
    One class can reuse another class.
    3. Polymorphism
    Same action name, different behavior depending on the object.
    4. Abstraction
    Hide unnecessary details, show only the important interface.
    We will learn them slowly, not all at once.
--------------------------
Important correction to a common misunderstanding

What you said before about OOP had some good intuition, but it needs fixing:

    class is not “the object”
    object is not “the inputs from the user”
    polymorphism is not “a class taking many attributes”

Better version:

    class = blueprint
    object = instance created from that blueprint
    inheritance = one class extends another
    polymorphism = different classes respond to the same method in different ways
    abstraction = hide complexity
    encapsulation = control access to data

That is the clean foundation.
*/