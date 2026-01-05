# LifeTime App – Data Flow

## Flow: User Age → Global Life Graph

```mermaid
flowchart TD

A[User enters age<br/>Start.tsx] --> B[POST /api/user-profile/<br/>api/user.ts]

B --> C[Django URL<br/>urls.py]
C --> D[UserProfileView.post<br/>views.py]
D --> E[UserProfileSerializer<br/>serializers.py]
E --> F[UserProfile model<br/>models.py]

F --> G[Response { userId }<br/>views.py]
G --> H[Set userId in state<br/>Start.tsx]

H --> I[Level 1 Inputs<br/>Level1.tsx]
I --> J[POST /api/level1/<br/>api/level1.ts]

J --> K[Level1InputView<br/>views.py]
K --> L[calculate_level1<br/>utils.py]
L --> M[Level1ComputedResult<br/>models.py]

M --> N[Life Summary Request<br/>api/lifeSummary.ts]
N --> O[LifeSummaryView.get<br/>views.py]

O --> P[calculate_category2_years<br/>utils.py]
P --> Q[Global Life Result JSON]

Q --> R[Cat1Bar graph updates<br/>App.tsx]
