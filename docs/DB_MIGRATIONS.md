# Official documentation

https://orkhan.gitbook.io/typeorm/docs/migrations

# TypeORM migration Usage

### _Location_

Make sure you are in the `user-ms` folder.

```bash
$ pwd
```

Or, if you are in root folder, modify all commands to include `user-ms` before the command.

```bash
$ yarn user-ms <command>
```

### _Generation_

Each time you want to make some changes in DB schema, you have to create/modify `*.entity.ts` files and then generate a new migration.
`*.entity.ts` represents the schema of the table in the database. Once you have made changes in the schema, you have to build the project, and only after that you can generate migrations.

Build `*.entity.ts` changes

```bash
$ yarn build
```

After building successfully, you can generate a new migration.

```bash
$ yarn migration:generate migration/name-of-migration
```

> **NOTE:**
> We use `migration` before `name-of-migration` to store all migrations in one `migration` folder.

> **NOTE:**
> Each time you generate a new migration, TypeORM compares all your entities and DB schemas and if there are any mismatches, it will be added in you migration as a change.

### _Running_

After generating a new migration, you have to apply it to the database. But first, you have to build the project.

```bash
$ yarn build
```

After building successfully, you can run the migration.

```bash
$ yarn migration:run
```

### _Reverting_

If you want to revert the last migration (mostly for writing raw SQL queries), you can do it by running the following command.

```bash
$ yarn migration:revert
```

### _Generating empty migration_

If you want to create empty migration, you can do it by running the following command.

```bash
    $ yarn migration:create:empty migration/NameOfMigration
```
