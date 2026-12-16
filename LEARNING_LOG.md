# RESER-DEV-0408 - Onboarding Log

## Task 1

### Environment
-   OS: Linux
-   Node: v22.23.4 and npm: 10.9.9
-   Editor: VS CODE/ Antigravity


### What I did
-   Initialized the project repo
-   Initialized the git

### What clicked
-  

### What's still fuzzy
- 

## Task 2

### Sanity Setup
-   Run the command `npm create sanity@latest -- --output-path studio --typescript` to install sanity
-   Login on the dashboard

### Sanity Overview
-   Sanity is a headless CMS: content lives as JSON documents in a hosted Content Lake, I define the content model as code in a React-based Studio, and my frontend fetches data with GROQ queries. TypeScript comes in through typing the Studio config and, later, generating types from the schema with TypeGen.
-   Studio defines and edits content, Content Lake stores it, GROQ fetches it.
-   "slug":slug.current \- slug is not a string. its { _type: 'slug', current: 'my-project' }, the "slug" is for the output.   

### GROQ Overview
-   "Graph-Relational Object Queries", Sanity Query Language
-   \* \- stands for all
-   [_type == "x"] \- stands for filter
-   { field1, field2 } \- projection
-   | \- pipline, it fowards the result from the left to the input for the right, just like the linux/unix


### Sanity Working
-   `npm create sanity@latest -- --output-path studio --typescript` running this command setups up sanity.
-   You need to login to sanity using your google account.
-   `cd studio && npm run dev` this will initialize the Studio and serve at port 3333
-   Need to use the `defineType` and `defineField` methods of the sanity to define the Content Structure
-   Example:
    ```
    import { defineType, defineField } from "sanity";

    export const project = defineType({
        name:'project',
        title: 'Project',
        type: 'document',
        fields: [
            defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
                validation: (rule) => rule.required(),
            }),
            defineField({
                name: 'slug',
                title: 'Slug',
                type: 'slug',
                options: {source: 'title'},
                validation: (rule) => rule.required()
            }),
            defineField({
                name: 'description',
                title: 'Description',
                type: 'text',
                rows: 3
            }),
            defineField({
                name: 'status',
                title: 'Status',
                type: 'string',
                options: { list: ['draft', 'published', 'archived']}
            })
        ],
        preview: {
            select: {
                title: 'title',
                subtitle: 'status'
            },
        }
    })
    ```
-   Needed to import in `schemaTypes/index.ts`

### Payload

-   To generate types `npx payload generate:types` in the payload folder.
