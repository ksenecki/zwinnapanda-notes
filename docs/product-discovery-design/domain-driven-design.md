# Domain-Driven Design

Domain-Driven Design aligns software development with the actual business domain, using insights from domain experts to shape the codebase. This approach breaks down large systems into manageable components called bounded contexts, each with its own internal model.

By using this approach, developers, domain experts, and users can share a common vocabulary called ubiquitous language. This shared vocabulary ensures the software's structure directly matches real-world business concepts.

This methodology works best for complex projects where strategic design patterns help organize domain concepts and partition large applications.

## Strategic design
1. **Bounded contexts.** A clearly defined boundary containing a specific model within the larger domain.
2. **Context mapping.** A technique to define relationships and data flow between different bounded contexts.
3. **Strategic patterns.** Architectural patterns used to organize the system.
4. **Shared kernel.** A shared resource or code library common to multiple bounded contexts.
5. **Anti-corruption layer.** A translation layer that prevents external system models from leaking into a clean core domain model.
6. **Ubiquitous language.** A shared, evolving vocabulary used by the entire team to guarantee clarity and alignment.

## Tactical design patterns
1. **Entity.** An object defined by a unique identity that persists through a distinct lifecycle.
2. **Value object.** An immutable object defined entirely by its properties, with no unique identity.
3. **Aggregate.** A cluster of domain objects treated as a single transactional unit with a defined boundary.
4. **Repository.** An abstraction layer that behaves like an in-memory collection for retrieving and storing aggregates.
5. **Factory.** A design pattern used to isolate the creation logic of complex objects.
6. **Service.** An operation or behavior that is important to the domain but does not naturally belong inside a specific entity or value object.