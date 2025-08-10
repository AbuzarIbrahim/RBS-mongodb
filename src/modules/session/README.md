
# Session Module

## Overview
The Session Module manages user sessions in the Friends Campus Backend system. It provides functionality for creating, validating, and managing user sessions with tracking of device and access information.

## Key Components

### SessionModule
- Integrates with TypeORM
- Provides SessionService
- Manages session entities

### SessionService
- Handles session operations
- Manages session lifecycle
- Provides validation methods
- Implements soft deletion

### Session Entity
- Extends BaseEntity
- Implements auditing
- Tracks session metadata
- Stores access information

## Features
- Session creation and management
- Session validation
- IP address tracking
- User agent tracking
- Pagination support
- Soft delete capability
- Audit trail support

## Data Structure

### Session Entity
```typescript
@Entity()
@Auditable()
export class Session extends BaseEntity {
  @Column()
  userId: number;

  @Column()
  ip: string;

  @Column()
  userAgent: string;
}
```

## API Methods

### Create Session
```typescript
create(createSessionDto: CreateSessionDto): Promise<Session>
```
- Creates new session entry
- Stores user and device info
- Returns created session

### Get Valid Sessions
```typescript
getValidSessions(userId: string, page: number, limit: number): Promise<{
  count: number;
  page: number;
  totalCount: number;
  totalPage: number;
  results: Session[];
}>
```
- Retrieves active sessions
- Supports pagination
- Returns session metadata

### Validate Session
```typescript
validateSession(id: number): Promise<Session>
```
- Checks session validity
- Returns session if valid
- Supports authentication

### Invalidate Session
```typescript
invalidateSession(id: number): Promise<Session>
```
- Soft deletes session
- Maintains audit trail
- Returns affected session

## Usage
1. Import SessionModule in your app.module.ts
2. Inject SessionService where needed
3. Use session management methods
4. Handle session lifecycle

## Dependencies
- NestJS core modules
- TypeORM for data persistence
- Base entity functionality
- Audit decorator support

## Best Practices
- Regular session cleanup
- Implement session timeouts
- Track suspicious activity
- Maintain audit logs
- Handle session conflicts

## Security Features
- IP address logging
- User agent tracking
- Soft deletion support
- Audit trail creation
- Session validation

## Error Handling
- Session validation failures
- Invalid session IDs
- Database operation errors
- Concurrent access issues

## Integration

### Module Import
```typescript
@Module({
  imports: [SessionModule],
  // ...
})
```

### Service Injection
```typescript
constructor(private readonly sessionService: SessionService) {}
```

## Notes
- Sessions are auditable
- Supports soft deletion
- Maintains access logs
- Tracks device info
- Enables session management
