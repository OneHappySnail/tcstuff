# Chip Counter for Active Workspace Stylesheets
A simple chip that displays the value count of a defined property in Active Workspace XRT stylesheets.

## Deploy

- Copy this kit to %TC_ROOT%\aws2\stage\src
- Rebuild and publish the Active Workspace client (awbuild.cmd/.sh)

## Configure

In ./src/viewmodel/ChipCounterViewModel.json you may configure:

- propertyName: The name of the property from which to get the value count
- withLabel: Wether to prepend the chipLabel text defined in ./src/i18n/ChipCounterMessages.json to the count 

## Use in Stylesheets
```xml

<htmlPanel declarativeKey="ChipCounter" />


```
