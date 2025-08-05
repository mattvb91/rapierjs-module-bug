On main branch causes error:

```
npm i
npm run dev
```

Fixed error with patch:

```
rm -rf ./node_modules  # Just making sure clean state
git checkout fix-patch
npm i
npm run dev
```

